---
titulo: "Security Command Center: qué vigila, qué cuesta y qué no ve"
resumen: La consola de seguridad de Google Cloud ha cambiado tanto en 2026 que muchas guías ya no sirven. Cómo funciona por dentro, en qué orden la implantaría, a partir de cuántas vCPU conviene la suscripción y qué puntos ciegos hay que comprobar.
fecha: 2026-12-23
categoria: informatica
etiquetas: [seguridad, cloud, Google Cloud, detección de amenazas, costes, Terraform]
---

Security Command Center (SCC) es el servicio de Google Cloud que reúne en un mismo sitio lo mal configurado, lo vulnerable y lo que parece un ataque. Se activa desde la consola en pocos pasos. Que sirva para algo depende de lo que se haga después.

Si solo vas a leer una cosa:

- **Standard es gratis** y puede que ya lo tengas activado. Premium añade detección de amenazas y rutas de ataque.
- **Enterprise ya no se vende** y se apaga el 21 de mayo de 2027. Con él desaparece la cobertura de AWS y Azure.
- **A partir de unas 300 vCPU encendidas todo el mes**, si gastas hasta 300.000 USD al año en Google Cloud, la suscripción mínima sale más barata que el pago por uso.
- **La prueba gratuita de 30 días se convierte sola en pago por uso.**

Material para descargar:

- [Documento IEEE en español](../../papers/security-command-center.pdf) · [Full IEEE paper in English](../../papers/security-command-center-en.pdf)
- [Base de Terraform](../../papers/security-command-center.tf): registros, detección propia, avisos, histórico y silencios.
- [Datos de los escenarios de coste](../../papers/security-command-center.csv)

Es un borrador de estudio, hecho con la documentación pública a 23 de diciembre de 2026. El Terraform pasa `terraform validate`, pero no lo he aplicado en una organización real.

## Cómo funciona

<figure class="diagrama ancho">
<svg viewBox="0 0 760 404" role="img" aria-labelledby="scc-arq-t"><title id="scc-arq-t">Arquitectura de Security Command Center</title><defs><marker id="scc-arq-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="scc-arq-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><text x="92" y="20" class="t-seccion t-medio">Señales</text><text x="315" y="20" class="t-seccion t-medio">Detectores</text><text x="510" y="20" class="t-seccion t-medio">Registro</text><text x="677" y="20" class="t-seccion t-medio">Salidas</text><rect x="10" y="34" width="165" height="44" rx="6" class="caja-fondo"/><text x="92.5" y="53" class="t-titulo t-medio">Cloud Asset Inventory</text><text x="92.5" y="68" class="t-tenue t-medio">configuración e IAM</text><rect x="215" y="34" width="200" height="44" rx="6" class="caja"/><text x="315" y="53" class="t-titulo t-medio">Compliance Manager</text><text x="315" y="68" class="t-tenue t-medio">configuración incorrecta</text><path d="M175 56H213" class="linea" marker-end="url(#scc-arq-n)"/><path d="M415 56H453" class="linea" marker-end="url(#scc-arq-n)"/><rect x="10" y="90" width="165" height="44" rx="6" class="caja-fondo"/><text x="92.5" y="109" class="t-titulo t-medio">Cloud Logging</text><text x="92.5" y="124" class="t-tenue t-medio">auditoría, DNS, Workspace</text><rect x="215" y="90" width="200" height="44" rx="6" class="caja"/><text x="315" y="109" class="t-titulo t-medio">Event Threat Detection</text><text x="315" y="124" class="t-tenue t-medio">amenazas en los registros</text><path d="M175 112H213" class="linea" marker-end="url(#scc-arq-n)"/><path d="M415 112H453" class="linea" marker-end="url(#scc-arq-n)"/><rect x="10" y="146" width="165" height="44" rx="6" class="caja-fondo"/><text x="92.5" y="165" class="t-titulo t-medio">Discos e imágenes</text><text x="92.5" y="180" class="t-tenue t-medio">clones, sin agente</text><rect x="215" y="146" width="200" height="44" rx="6" class="caja"/><text x="315" y="165" class="t-titulo t-medio">Vulnerability Assessment</text><text x="315" y="180" class="t-tenue t-medio">CVE y secretos</text><path d="M175 168H213" class="linea" marker-end="url(#scc-arq-n)"/><path d="M415 168H453" class="linea" marker-end="url(#scc-arq-n)"/><rect x="10" y="202" width="165" height="44" rx="6" class="caja-fondo"/><text x="92.5" y="221" class="t-titulo t-medio">Memoria y kernel</text><text x="92.5" y="236" class="t-tenue t-medio">hipervisor, DaemonSet</text><rect x="215" y="202" width="200" height="44" rx="6" class="caja"/><text x="315" y="221" class="t-titulo t-medio">VM / Container / Run TD</text><text x="315" y="236" class="t-tenue t-medio">amenazas en ejecución</text><path d="M175 224H213" class="linea" marker-end="url(#scc-arq-n)"/><path d="M415 224H453" class="linea" marker-end="url(#scc-arq-n)"/><rect x="10" y="258" width="165" height="44" rx="6" class="caja-fondo"/><text x="92.5" y="277" class="t-titulo t-medio">Internet</text><text x="92.5" y="292" class="t-tenue t-medio">sondeo desde fuera</text><rect x="215" y="258" width="200" height="44" rx="6" class="caja"/><text x="315" y="277" class="t-titulo t-medio">External Exposure</text><text x="315" y="292" class="t-tenue t-medio">alcanzable y explotable</text><path d="M175 280H213" class="linea" marker-end="url(#scc-arq-n)"/><path d="M415 280H453" class="linea" marker-end="url(#scc-arq-n)"/><rect x="455" y="34" width="110" height="268" rx="6" class="caja"/><text x="510" y="142.5" class="t-titulo t-medio">Hallazgos</text><text x="510" y="157.5" class="t-tenue t-medio">clase</text><text x="510" y="172.5" class="t-tenue t-medio">severidad</text><text x="510" y="187.5" class="t-tenue t-medio">estado</text><text x="510" y="202.5" class="t-tenue t-medio">silencio</text><rect x="605" y="34" width="145" height="44" rx="6" class="caja"/><text x="677.5" y="53" class="t-titulo t-medio">Pub/Sub</text><text x="677.5" y="68" class="t-tenue t-medio">guardia, tickets</text><path d="M565 56H603" class="linea" marker-end="url(#scc-arq-n)"/><rect x="605" y="108.6" width="145" height="44" rx="6" class="caja"/><text x="677.5" y="127.6" class="t-titulo t-medio">BigQuery</text><text x="677.5" y="142.6" class="t-tenue t-medio">histórico</text><path d="M565 130.6H603" class="linea" marker-end="url(#scc-arq-n)"/><rect x="605" y="183.2" width="145" height="44" rx="6" class="caja"/><text x="677.5" y="202.2" class="t-titulo t-medio">Cloud Logging</text><text x="677.5" y="217.2" class="t-tenue t-medio">Premium, organización</text><path d="M565 205.2H603" class="linea" marker-end="url(#scc-arq-n)"/><rect x="605" y="257.8" width="145" height="44" rx="6" class="caja"/><text x="677.5" y="276.8" class="t-titulo t-medio">Consola y API</text><text x="677.5" y="291.8" class="t-tenue t-medio">investigación</text><path d="M565 279.8H603" class="linea" marker-end="url(#scc-arq-n)"/><rect x="10" y="342" width="165" height="52" rx="6" class="caja-acento"/><text x="92.5" y="365" class="t-titulo t-medio">Recursos de alto valor</text><text x="92.5" y="380" class="t-tenue t-medio">tú eliges, máx. 1.000</text><rect x="215" y="342" width="350" height="52" rx="6" class="caja-acento"/><text x="390" y="365" class="t-titulo t-medio">Risk Engine</text><text x="390" y="380" class="t-tenue t-medio">simula ataques desde Internet · Premium, organización</text><rect x="605" y="342" width="145" height="52" rx="6" class="caja-acento"/><text x="677.5" y="365" class="t-titulo t-medio">Issues</text><text x="677.5" y="380" class="t-tenue t-medio">rutas de ataque</text><path d="M175 368H213" class="linea-acento" marker-end="url(#scc-arq-a)"/><path d="M565 368H603" class="linea-acento" marker-end="url(#scc-arq-a)"/><path d="M510 304V340" class="linea-acento" marker-end="url(#scc-arq-a)" marker-start="url(#scc-arq-a)"/></svg>
<figcaption>Cada detector lee una señal distinta y escribe en el mismo registro. En rojo, lo que solo existe con Premium activado en toda la organización.</figcaption>
</figure>

La unidad de trabajo es el **hallazgo** (*finding*): clase, severidad, estado y recurso afectado. Risk Engine toma esos hallazgos y simula a un atacante que parte de Internet. Si encuentra un camino hasta algo valioso, genera un ***issue***.

SCC detecta y prioriza. No parchea, no aísla máquinas y no sustituye a un SIEM. Para impedir cosas siguen estando Organization Policy, IAM y [VPC Service Controls](../vpc-service-controls/), entre otros.

| | Standard | Premium |
|---|---|---|
| Configuración | Marco Security Essentials | Además, CIS, NIST, ISO 27001, PCI DSS, SOC 2 y controles propios |
| CVE, sin agente | Semanal, solo críticas | Cada 12 horas, críticas y altas |
| Amenazas | Anomalías y acciones sensibles | Registros, VM, GKE, Cloud Run y agentes de IA |
| Exposición externa | No | Sí |
| Rutas de ataque | No | Sí, solo a nivel de organización |
| Hallazgos activos | 35 días | 13 meses |

La comparación completa está en la [página de niveles](https://docs.cloud.google.com/security-command-center/docs/service-tiers).

## Lo que ha cambiado y rompe las guías antiguas

<figure class="diagrama ancho">
<svg viewBox="0 0 760 190" role="img" aria-labelledby="scc-cal-t"><title id="scc-cal-t">Calendario de cambios y retiradas</title><defs><marker id="scc-cal-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="scc-cal-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><path d="M40 96H730" class="linea"/><path d="M60.0 62V96" class="linea"/><circle cx="60.0" cy="96" r="5" class="punta"/><text x="60" y="40" class="t-titulo t-medio">11 feb 2026</text><text x="60" y="55" class="t-medio t-tenue">nuevo Standard</text><path d="M196.6 96V130" class="linea-acento"/><circle cx="196.6" cy="96" r="5" class="relleno-acento"/><text x="196.552" y="146" class="t-titulo t-medio t-acento">21 may 2026</text><text x="196.552" y="161" class="t-medio t-tenue">Enterprise: fin de venta</text><path d="M420.0 62V96" class="linea"/><circle cx="420.0" cy="96" r="5" class="punta"/><text x="420" y="40" class="t-titulo t-medio">30 oct 2026</text><text x="420" y="55" class="t-medio t-tenue">cierra Artifact guard en CI/CD</text><path d="M549.7 96V130" class="linea-acento"/><circle cx="549.7" cy="96" r="5" class="relleno-acento"/><text x="549.655" y="146" class="t-titulo t-medio t-acento">1 feb 2027</text><text x="549.655" y="161" class="t-medio t-tenue">cierra DSPM</text><path d="M700.0 62V96" class="linea-acento"/><circle cx="700.0" cy="96" r="5" class="relleno-acento"/><text x="700" y="40" class="t-titulo t-medio t-acento">21 may 2027</text><text x="700" y="55" class="t-medio t-tenue">cierra Enterprise</text><path d="M494.5 80V112" class="linea discontinua"/><text x="494.483" y="126" class="t-medio">23 dic</text></svg>
<figcaption>Lo que conviene tener en cuenta antes de diseñar nada nuevo.</figcaption>
</figure>

**Enterprise.** Google [remite a Wiz](https://cloud.google.com/security/products/security-command-center) a quien necesite cubrir varias nubes. Si tienes contrato, elige tú el nivel de destino: el [aviso de cierre](https://docs.cloud.google.com/security-command-center/docs/deprecations) habla de pasar a Premium y [otra página](https://docs.cloud.google.com/security-command-center/docs/modify-enterprise-tier) dice que una suscripción vencida cae a Standard.

**Security Health Analytics.** Casi todos los tutoriales empiezan por aquí, pero [no está disponible en activaciones nuevas](https://docs.cloud.google.com/security-command-center/docs/concepts-security-health-analytics). Lo sustituye Compliance Manager, y hay dos trampas:

1. En Premium, los marcos [no se aplican automáticamente](https://docs.cloud.google.com/security-command-center/docs/compliance-manager-enable) a la organización. La documentación de AI Protection dice que sí despliega Security Essentials. No lo des por hecho: míralo en la consola.
2. **Las reglas propias cambian de signo.** En Security Health Analytics hay hallazgo cuando la expresión CEL es `true`. En Compliance Manager, [cuando es `false`](https://docs.cloud.google.com/security-command-center/docs/compliance-manager-write-cel-expressions). Si copias una regla sin tocarla, avisará de los recursos que están bien.

**DSPM.** La gestión de postura de datos cierra a partir del 1 de febrero de 2027 y no admite organizaciones nuevas. La página de producto de SCC todavía la anuncia.

## Cada detector tiene su reloj

<figure class="diagrama ancho">
<svg viewBox="0 0 760 330" role="img" aria-labelledby="scc-cad-t"><title id="scc-cad-t">Cadencia de cada detector en escala logarítmica</title><defs><marker id="scc-cad-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="scc-cad-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><path d="M235.0 34V292" class="rejilla"/><text x="235" y="24" class="t-medio t-tenue">1 min</text><path d="M365.7 34V292" class="rejilla"/><text x="365.727" y="24" class="t-medio t-tenue">15 min</text><path d="M432.6 34V292" class="rejilla"/><text x="432.648" y="24" class="t-medio t-tenue">1 h</text><path d="M519.1 34V292" class="rejilla"/><text x="519.143" y="24" class="t-medio t-tenue">6 h</text><path d="M586.1 34V292" class="rejilla"/><text x="586.064" y="24" class="t-medio t-tenue">24 h</text><path d="M680.0 34V292" class="rejilla"/><text x="680" y="24" class="t-medio t-tenue">7 días</text><text x="225" y="52" class="t-fin">Event Threat Detection</text><rect x="235" y="40" width="130.7" height="16" class="barra"/><text x="371.727" y="52">&lt; 15 min</text><text x="225" y="77" class="t-fin">VM TD, memoria</text><rect x="235" y="65" width="164.2" height="16" class="barra"/><text x="405.188" y="77">30 min</text><text x="225" y="102" class="t-fin">External Exposure</text><rect x="235" y="90" width="317.6" height="16" class="barra"/><text x="558.603" y="102">~12 h</text><text x="225" y="127" class="t-fin">Vulnerability Assessment</text><rect x="235" y="115" width="317.6" height="16" class="barra"/><text x="558.603" y="127">~12 h</text><text x="225" y="152" class="t-fin">Vulnerability Assessment</text><rect x="235" y="140" width="445.0" height="16" class="relleno-acento"/><text x="686" y="152" class="t-acento">semanal</text><text x="225" y="177" class="t-fin">Compliance Manager, lotes</text><rect x="235" y="165" width="331.5" height="16" class="barra"/><text x="572.491" y="177">16 h</text><text x="225" y="202" class="t-fin">Compliance Manager, lotes</text><rect x="235" y="190" width="373.2" height="16" class="relleno-acento"/><text x="614.247" y="202" class="t-acento">38 h</text><text x="225" y="227" class="t-fin">VM TD, disco</text><rect x="235" y="215" width="351.1" height="16" class="barra"/><text x="592.064" y="227">a diario</text><text x="225" y="252" class="t-fin">Rutas de ataque</text><rect x="235" y="240" width="384.5" height="16" class="barra"/><text x="625.525" y="252">hasta 48 h</text><text x="225" y="277" class="t-fin">Web Security Scanner</text><rect x="235" y="265" width="445.0" height="16" class="barra"/><text x="686" y="277">semanal</text><rect x="235" y="306" width="14.0" height="12" class="barra"/><text x="255" y="316">Premium</text><rect x="330" y="306" width="14.0" height="12" class="relleno-acento"/><text x="350" y="316">Standard</text></svg>
<figcaption>Latencia o tiempo entre pasadas, en escala logarítmica. Son objetivos documentados, no garantías.</figcaption>
</figure>

Una máquina que vive tres horas puede no coincidir nunca con el análisis de vulnerabilidades. Para lo efímero, el control tiene que estar en la imagen y en el canal de despliegue.

Otros puntos ciegos que comprobaría:

- **Event Threat Detection no ve lo que no se registra.** La mayoría de los registros de Data Access, los de DNS y los de Workspace [hay que activarlos](https://docs.cloud.google.com/security-command-center/docs/concepts-event-threat-detection-overview).
- **[Vulnerability Assessment](https://docs.cloud.google.com/security-command-center/docs/vulnerability-assessment-google-cloud) se salta** las VM confidenciales, los discos con claves CSEK y los cifrados con CMEK dentro de un perímetro de VPC Service Controls.
- **Container Threat Detection** exige nodos con Container-Optimized OS y trae trece detectores apagados.
- **Risk Engine** no contempla atacantes internos ni fallos de día cero. Una puntuación de 0 no significa riesgo 0.

## Por qué hay que decirle qué importa

<figure class="diagrama ancho">
<svg viewBox="0 0 760 236" role="img" aria-labelledby="scc-ruta-t"><title id="scc-ruta-t">Dos entradas y un cuello de botella</title><defs><marker id="scc-ruta-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="scc-ruta-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><rect x="10" y="92" width="90" height="44" rx="6" class="caja-fondo"/><text x="55" y="118.5" class="t-titulo t-medio">Internet</text><rect x="150" y="30" width="160" height="54" rx="6" class="caja"/><text x="230" y="54" class="t-titulo t-medio">VM expuesta</text><text x="230" y="69" class="t-tenue t-medio">CVE crítica con exploit</text><rect x="150" y="144" width="160" height="54" rx="6" class="caja"/><text x="230" y="168" class="t-titulo t-medio">Cloud Run público</text><text x="230" y="183" class="t-tenue t-medio">imagen vulnerable</text><rect x="370" y="84" width="165" height="60" rx="6" class="caja-acento"/><text x="452.5" y="111" class="t-titulo t-medio">sa-backend@</text><text x="452.5" y="126" class="t-tenue t-medio">cuello de botella</text><rect x="600" y="12" width="150" height="50" rx="6" class="caja"/><text x="675" y="34" class="t-titulo t-medio">BigQuery</text><text x="675" y="49" class="t-tenue t-medio">clientes · HIGH = 10</text><rect x="600" y="89" width="150" height="50" rx="6" class="caja"/><text x="675" y="111" class="t-titulo t-medio">Cloud Storage</text><text x="675" y="126" class="t-tenue t-medio">facturas · HIGH = 10</text><rect x="600" y="166" width="150" height="50" rx="6" class="caja"/><text x="675" y="188" class="t-titulo t-medio">Cloud SQL</text><text x="675" y="203" class="t-tenue t-medio">pedidos · HIGH = 10</text><path d="M100 106C125 106 125 57 148 57" class="linea" marker-end="url(#scc-ruta-n)"/><path d="M100 122C125 122 125 171 148 171" class="linea" marker-end="url(#scc-ruta-n)"/><path d="M310 57C345 57 340 104 368 104" class="linea" marker-end="url(#scc-ruta-n)"/><path d="M310 171C345 171 340 124 368 124" class="linea" marker-end="url(#scc-ruta-n)"/><path d="M535 104C570 104 565 37 598 37" class="linea-acento" marker-end="url(#scc-ruta-a)"/><path d="M535 114H598" class="linea-acento" marker-end="url(#scc-ruta-a)"/><path d="M535 124C570 124 565 191 598 191" class="linea-acento" marker-end="url(#scc-ruta-a)"/><text x="452" y="172" class="t-acento t-medio">quitar un rol aquí</text><text x="452" y="187" class="t-acento t-medio">corta las seis rutas</text></svg>
<figcaption>Ejemplo ficticio. Corregir la CVE cierra una de las dos entradas. Quitarle permisos a la cuenta de servicio cierra todas las rutas dibujadas.</figcaption>
</figure>

De forma muy simplificada, la puntuación de un hallazgo es la proporción de ataques simulados que llegan, multiplicada por el valor del recurso y por el número de recursos expuestos:

$$
s \approx p \cdot v \cdot n
$$

Si llega el 40 % y los tres almacenes están marcados como HIGH (10), sale $0{,}4 \cdot 10 \cdot 3 = 12$. Con el valor por defecto, LOW (1), sale 1,2. Una combinación tóxica es [crítica a partir de 10](https://docs.cloud.google.com/security-command-center/docs/toxic-combinations-overview). **El riesgo es el mismo; cambia que alguien haya declarado qué hay que proteger.**[^score]

[^score]: El [algoritmo real](https://docs.cloud.google.com/security-command-center/docs/attack-exposure-learn) usa más métricas. El conjunto admite hasta 1.000 recursos y los resultados se renuevan como mucho cada 48 horas.

Cuidado con los silencios: si silencias una vulnerabilidad, la simulación la considera no explotable. Una regla para quitar ruido puede borrar una ruta real.

## Cómo lo implantaría

1. **Decidir lo difícil de cambiar.** Ámbito de organización, ubicación de los datos (`global`, `eu`, `us` o `sa`) y clave de cifrado. SCC no comprueba que la ubicación respete tu política `gcp.resourceLocations`.
2. **Preparar los perímetros.** Con VPC Service Controls, los agentes de servicio de SCC necesitan reglas de entrada y salida.
3. **Activar Premium desde la consola** y anotar el día 30.
4. **Desplegar un marco** y comprobarlo con un recurso mal configurado a propósito en un proyecto de pruebas.
5. **Activar los registros que faltan.** Empezaría por Data Access de IAM y Resource Manager, y por Cloud DNS. Para detectar *malware* por red, Google considera que DNS basta en la mayoría de los casos.
6. **Declarar los recursos de alto valor**, por etiquetas o *tags*.
7. **Separar lo urgente del histórico.** A la guardia, por Pub/Sub, solo amenazas y rutas graves. A BigQuery, todo.
8. **Silenciar con reglas dinámicas**, con dueño y caducidad.

El primer análisis puede tardar 24 horas y algunos servicios, 48. Un panel limpio el primer día no demuestra nada.

El aviso urgente, en Terraform:

```hcl
resource "google_scc_v2_organization_notification_config" "urgent" {
  config_id    = "scc-urgent"
  organization = var.org_id
  location     = var.scc_location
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
```

En BigQuery haría lo contrario: **exportar sin filtrar por estado**. Si filtras por `ACTIVE`, el paso a `INACTIVE` [nunca llega](https://docs.cloud.google.com/security-command-center/docs/how-to-analyze-findings-in-big-query) y la tabla acumula problemas que ya están resueltos. El estado actual se obtiene con la última fila de cada hallazgo:

```sql
SELECT finding.category, finding.severity, COUNT(*) AS n
FROM (
  SELECT * FROM `PROYECTO.scc_findings.findings`
  WHERE TRUE
  QUALIFY ROW_NUMBER() OVER (
    PARTITION BY source_id, finding_id ORDER BY event_time DESC) = 1
)
WHERE finding.state = 'ACTIVE'
GROUP BY 1, 2
ORDER BY n DESC
```

## Cuánto cuesta

Hay dos formas de [pagar Premium](https://cloud.google.com/security-command-center/pricing):

- **Suscripción:** el 5 % del gasto anual en Google Cloud, o del compromiso si es mayor. Mínimo, 15.000 USD y 12 meses.
- **Pago por uso:** según el consumo de los servicios protegidos.

| Concepto (USD) | Organización | Proyecto |
|---|---:|---:|
| vCPU-hora (Compute Engine, GKE, Cloud SQL, Cloud Run, AlloyDB…) | 0,0057 | 0,0071 |
| Slot-hora de BigQuery Editions | 0,004384 | 0,00548 |
| TiB analizado en BigQuery | 0,80 | 1,00 |
| Millón de operaciones de Cloud Storage, clase A / B | 1,60 / 0,16 | 2,00 / 0,20 |
| Imagen analizada | 0,20 | 0,20 |

El umbral es una división. La suscripción mínima equivale a 1.250 USD al mes, y 1.250 / 0,0057 son 219.300 vCPU-hora: **unas 300 vCPU funcionando sin parar**. Por encima de 300.000 USD de gasto anual manda el 5 %.

<figure class="diagrama ancho">
<svg viewBox="0 0 760 262" role="img" aria-labelledby="scc-coste-t"><title id="scc-coste-t">Coste anual por escenario</title><defs><marker id="scc-coste-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="scc-coste-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><path d="M180.0 26V222" class="rejilla"/><text x="180" y="18" class="t-medio t-tenue">0</text><path d="M317.5 26V222" class="rejilla"/><text x="317.5" y="18" class="t-medio t-tenue">50.000 USD</text><path d="M455.0 26V222" class="rejilla"/><text x="455" y="18" class="t-medio t-tenue">100.000 USD</text><path d="M592.5 26V222" class="rejilla"/><text x="592.5" y="18" class="t-medio t-tenue">150.000 USD</text><text x="170" y="54" class="t-titulo t-fin">Startup</text><rect x="180" y="32" width="7.4" height="15" class="relleno-acento"/><text x="193.396" y="43.5" class="t-acento">2.690 USD</text><rect x="180" y="50" width="41.2" height="15" class="barra"/><text x="227.25" y="61.5">15.000 USD</text><text x="170" y="102" class="t-titulo t-fin">SaaS</text><rect x="180" y="80" width="57.3" height="15" class="relleno-acento"/><text x="243.27" y="91.5" class="t-acento">20.825 USD</text><rect x="180" y="98" width="68.8" height="15" class="barra"/><text x="254.75" y="109.5">25.000 USD</text><text x="170" y="150" class="t-titulo t-fin">Plataforma de datos</text><rect x="180" y="128" width="282.1" height="15" class="relleno-acento"/><text x="468.052" y="139.5" class="t-acento">102.564 USD</text><rect x="180" y="146" width="343.8" height="15" class="barra"/><text x="529.75" y="157.5">125.000 USD</text><text x="170" y="198" class="t-titulo t-fin">Cómputo intensivo</text><rect x="180" y="176" width="426.0" height="15" class="relleno-acento"/><text x="612.012" y="187.5" class="t-acento">154.913 USD</text><rect x="180" y="194" width="165.0" height="15" class="barra"/><text x="351" y="205.5">60.000 USD</text><rect x="180" y="238" width="14.0" height="12" class="relleno-acento"/><text x="200" y="248">Pago por uso, organización</text><rect x="400" y="238" width="14.0" height="12" class="barra"/><text x="420" y="248">Suscripción</text></svg>
<figcaption>Coste anual a precio de lista en cuatro empresas inventadas, sin costes indirectos. La última gasta 1,2 millones al año, casi todo en cómputo con descuento por compromiso.</figcaption>
</figure>

La última barra es la que más me sorprendió. La tarifa va por vCPU-hora y en la lista de precios no aparece ninguna rebaja por descuentos de uso comprometido. Sobre una `n2-standard-4` en Iowa, Premium añade un 11,7 % al [precio de lista](https://cloud.google.com/products/compute/pricing/general-purpose). Si la tienes comprometida a tres años, añade un 26 %.

Activarlo solo en algunos proyectos cuesta un 25 % más por vCPU y te deja sin rutas de ataque. Compensa si esos proyectos suponen menos de un 80 % del consumo.

Y lo que no viene en el presupuesto:

- **Registros.** Cloud Logging cobra 0,50 USD por GiB. Activar Data Access sin medir antes es la forma más fácil de llevarse un susto.
- **Datos sensibles.** El descubrimiento va incluido con Premium de organización. Si lo configuras con ámbito de proyecto, se cobra aparte.
- **Reparto.** Los cargos van a la cuenta de facturación de cada proyecto. Avisa a los equipos antes de que lo descubran ellos.

A favor: si SCC no detecta una criptominería en tus VM Linux, Google puede devolver [hasta un millón de dólares en créditos](https://cloud.google.com/security-command-center/cryptomining-protection-program) cada 12 meses. Exige Premium en toda la organización y registro de DNS, entre otras condiciones, y no cubre GKE ni Cloud Run.

## El día a día

**Las amenazas no se cierran solas.** Un hallazgo de configuración pasa a inactivo cuando corriges el recurso. Uno de amenaza [sigue activo](https://docs.cloud.google.com/security-command-center/docs/how-to-investigate-threats) hasta que alguien lo cambia. [Classmethod lo comprobó](https://dev.classmethod.jp/articles/myan-gcp-scc-etd-20261022/) en octubre dando y quitando permisos a una cuenta externa.

**Los datos caducan.** Una vulnerabilidad inactiva se borra a los 7 días, una configuración inactiva a los 30 y una amenaza a los 90. Si alguna vez vas a necesitar más, exporta desde el primer día.

**El número total de hallazgos no dice casi nada.** Sube al activar más controles. Yo miraría el tiempo hasta que alguien se hace cargo, el tiempo hasta comprobar el cierre y los silencios vencidos.

**Automatiza primero el reparto, no la corrección.** Una función que revoca permisos ante cualquier aviso crítico es una cuenta muy privilegiada y una forma de tirar producción.

## Qué elegiría

<figure class="diagrama ancho">
<svg viewBox="0 0 760 214" role="img" aria-labelledby="scc-dec-t"><title id="scc-dec-t">Qué modalidad elegir</title><defs><marker id="scc-dec-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="scc-dec-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><rect x="8" y="34" width="130" height="56" rx="6" class="caja-fondo"/><text x="73" y="59" class="t-titulo t-medio">¿AWS o Azure?</text><text x="73" y="74" class="t-tenue t-medio">en el mismo panel</text><rect x="3" y="146" width="140" height="56" rx="6" class="caja"/><text x="73" y="171" class="t-titulo t-medio">CNAPP multinube</text><text x="73" y="186" class="t-tenue t-medio">SCC solo cubre GCP</text><path d="M73 90V144" class="linea" marker-end="url(#scc-dec-n)"/><text x="80" y="121">sí</text><path d="M138 62H159" class="linea" marker-end="url(#scc-dec-n)"/><text x="148" y="54" class="t-medio">no</text><rect x="161" y="34" width="130" height="56" rx="6" class="caja-fondo"/><text x="226" y="59" class="t-titulo t-medio">¿Amenazas?</text><text x="226" y="74" class="t-tenue t-medio">o rutas de ataque</text><rect x="156" y="146" width="140" height="56" rx="6" class="caja"/><text x="226" y="171" class="t-titulo t-medio">Standard</text><text x="226" y="186" class="t-tenue t-medio">gratis</text><path d="M226 90V144" class="linea" marker-end="url(#scc-dec-n)"/><text x="233" y="121">no</text><path d="M291 62H312" class="linea" marker-end="url(#scc-dec-n)"/><text x="301" y="54" class="t-medio">sí</text><rect x="314" y="34" width="130" height="56" rx="6" class="caja-fondo"/><text x="379" y="59" class="t-titulo t-medio">¿Toda la org.?</text><text x="379" y="74" class="t-tenue t-medio">rutas y Workspace</text><rect x="309" y="146" width="140" height="56" rx="6" class="caja"/><text x="379" y="171" class="t-titulo t-medio">Por proyecto</text><text x="379" y="186" class="t-tenue t-medio">sin rutas, +25 %</text><path d="M379 90V144" class="linea" marker-end="url(#scc-dec-n)"/><text x="386" y="121">no</text><path d="M444 62H465" class="linea" marker-end="url(#scc-dec-n)"/><text x="454" y="54" class="t-medio">sí</text><rect x="467" y="34" width="130" height="56" rx="6" class="caja-fondo"/><text x="532" y="59" class="t-titulo t-medio">¿Uso &gt; cuota?</text><text x="532" y="74" class="t-tenue t-medio">5 %, mín. 15.000</text><rect x="462" y="146" width="140" height="56" rx="6" class="caja"/><text x="532" y="171" class="t-titulo t-medio">Pago por uso</text><text x="532" y="186" class="t-tenue t-medio">Premium, organización</text><path d="M532 90V144" class="linea" marker-end="url(#scc-dec-n)"/><text x="539" y="121">no</text><path d="M597 62H618" class="linea" marker-end="url(#scc-dec-n)"/><text x="607" y="54" class="t-medio">sí</text><rect x="620" y="34" width="132" height="56" rx="6" class="caja-acento"/><text x="686" y="59" class="t-titulo t-medio">Suscripción</text><text x="686" y="74" class="t-tenue t-medio">Premium, 12 meses</text></svg>
<figcaption>«Cuota» es el precio de la suscripción anual, en USD.</figcaption>
</figure>

En un entorno pequeño empezaría con Standard y me aseguraría de que alguien recibe los avisos. Pagaría Premium por las amenazas en ejecución y las rutas de ataque, no por tener otra lista de configuraciones incorrectas.

Antes de comprarlo haría una prueba. Activaría el mes gratuito, declararía los diez recursos que más dolería perder y miraría qué rutas llegan hasta ellos. Si el día 30 nadie ha cambiado nada a raíz de lo que ha visto, el problema no lo arregla una suscripción.
