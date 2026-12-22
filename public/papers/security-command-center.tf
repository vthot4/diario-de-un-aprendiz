# Security Command Center Premium: base de operación a nivel de organización.
# Diario de un Aprendiz, diciembre de 2026.
#
# Comprobado con `terraform fmt` y `terraform validate` (Terraform 1.17.3,
# hashicorp/google 8.12.0). NO se ha aplicado contra una organización real.
# La activación del tier no está aquí: la documentación la describe por consola.
#
# Antes de aplicar:
#   - google_organization_iam_audit_config es autoritativo para cada servicio:
#     importa la configuración existente o la sobrescribirás.
#   - Los registros de Data Access y de DNS se pagan en Cloud Logging.

terraform {
  required_version = ">= 1.9"
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 8.12"
    }
  }
}

variable "org_id" {
  description = "ID numérico de la organización."
  type        = string
}

variable "project_id" {
  description = "Proyecto de seguridad que aloja el tema de Pub/Sub y el dataset."
  type        = string
}

variable "scc_location" {
  description = "Ubicación de SCC: global, o eu / us / sa con residencia de datos."
  type        = string
  default     = "global"

  validation {
    condition     = contains(["global", "eu", "us", "sa"], var.scc_location)
    error_message = "Usa global, eu, us o sa."
  }
}

variable "bigquery_location" {
  description = "Ubicación del dataset."
  type        = string
  default     = "EU"
}

variable "breakglass_accounts" {
  description = "Cuentas de emergencia cuyo uso debe generar un hallazgo."
  type        = list(string)
}

variable "sandbox_project_id" {
  description = "ID del proyecto de pruebas cuyos hallazgos LOW se silencian."
  type        = string
}

variable "dns_logged_networks" {
  description = "Redes VPC (self_link) en las que activar el registro de Cloud DNS."
  type        = set(string)
  default     = []
}

provider "google" {
  project               = var.project_id
  billing_project       = var.project_id
  user_project_override = true
}

# 1. Señal: registros que Event Threat Detection no recibe por defecto.

resource "google_organization_iam_audit_config" "identity" {
  for_each = toset(["iam.googleapis.com", "cloudresourcemanager.googleapis.com"])

  org_id  = var.org_id
  service = each.value

  audit_log_config { log_type = "ADMIN_READ" }
  audit_log_config { log_type = "DATA_READ" }
}

resource "google_dns_policy" "logging" {
  count = length(var.dns_logged_networks) > 0 ? 1 : 0

  name           = "scc-dns-logging"
  enable_logging = true

  dynamic "networks" {
    for_each = var.dns_logged_networks
    content { network_url = networks.value }
  }
}

# 2. Detección propia.

resource "google_scc_management_organization_event_threat_detection_custom_module" "breakglass" {
  organization     = var.org_id
  location         = "global"
  display_name     = "breakglass_account_used"
  type             = "CONFIGURABLE_BREAKGLASS_ACCOUNT_USED"
  enablement_state = "ENABLED"

  config = jsonencode({
    metadata = {
      severity       = "HIGH"
      description    = "Se ha usado una cuenta de emergencia."
      recommendation = "Confirma con la guardia que hay un incidente abierto. Si no, revoca las sesiones."
    }
    accounts = var.breakglass_accounts
  })
}

# En Compliance Manager la expresión describe el estado CORRECTO: hay hallazgo
# cuando es false. En los módulos propios de Security Health Analytics es al revés.
resource "google_cloud_security_compliance_cloud_control" "secure_boot" {
  parent           = "organizations/${var.org_id}"
  location         = "global"
  cloud_control_id = "vm-secure-boot"

  display_name              = "VM con arranque seguro"
  description               = "Las instancias de Compute Engine deben tener Secure Boot."
  categories                = ["CC_CATEGORY_INFRASTRUCTURE"]
  severity                  = "MEDIUM"
  finding_category          = "VM_SECURE_BOOT_DISABLED"
  remediation_steps         = "Para la instancia, activa Secure Boot y vuelve a arrancarla."
  supported_cloud_providers = ["GCP"]

  rules {
    description       = "Secure Boot activado"
    rule_action_types = ["RULE_ACTION_TYPE_DETECTIVE"]

    cel_expression {
      expression = "has(resource.data.shieldedInstanceConfig) && resource.data.shieldedInstanceConfig.enableSecureBoot == true"
      resource_types_values {
        values = ["compute.googleapis.com/Instance"]
      }
    }
  }
}

# 3. Salida urgente: solo lo que merece despertar a alguien.

resource "google_pubsub_topic" "urgent" {
  name = "scc-urgent"
}

resource "google_pubsub_subscription" "urgent" {
  name  = "scc-urgent-oncall"
  topic = google_pubsub_topic.urgent.id

  # Sin esto, la suscripción caduca tras 31 días sin actividad.
  expiration_policy { ttl = "" }
}

resource "google_scc_v2_organization_notification_config" "urgent" {
  config_id    = "scc-urgent"
  organization = var.org_id
  location     = var.scc_location
  description  = "Amenazas altas o críticas, combinaciones tóxicas y cuellos de botella"
  pubsub_topic = google_pubsub_topic.urgent.id

  streaming_config {
    filter = join(" AND ", [
      "state=\"ACTIVE\"",
      "NOT mute=\"MUTED\"",
      "(severity=\"HIGH\" OR severity=\"CRITICAL\")",
      "(finding_class=\"THREAT\" OR finding_class=\"TOXIC_COMBINATION\" OR finding_class=\"CHOKEPOINT\")",
    ])
  }
}

# 4. Histórico: sin filtro por estado, o BigQuery nunca verá los cierres.

resource "google_bigquery_dataset" "scc" {
  dataset_id = "scc_findings"
  location   = var.bigquery_location
}

resource "google_scc_v2_organization_scc_big_query_export" "all" {
  big_query_export_id            = "scc-all-findings"
  organization                   = var.org_id
  location                       = var.scc_location
  dataset                        = google_bigquery_dataset.scc.id
  description                    = "Todos los hallazgos y sus transiciones"
  filter                         = ""
  deletion_notifications_enabled = true
}

# 5. Ruido: regla dinámica, reversible y acotada. El recurso no expone la fecha
# de caducidad; para una excepción temporal usa gcloud con --expiry-time.

resource "google_scc_v2_organization_mute_config" "sandbox_low" {
  mute_config_id = "sandbox-low"
  organization   = var.org_id
  location       = var.scc_location
  type           = "DYNAMIC"
  description    = "Hallazgos LOW del proyecto de pruebas"
  filter         = "severity=\"LOW\" AND resource.project_display_name=\"${var.sandbox_project_id}\""
}
