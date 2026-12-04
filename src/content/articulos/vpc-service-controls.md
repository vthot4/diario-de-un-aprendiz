---
titulo: "VPC Service Controls: un perímetro para las APIs de Google Cloud"
resumen: En la nube, los datos no están detrás de un cortafuegos sino detrás de una API pública, y cualquiera con una credencial válida puede llamarla desde cualquier sitio. Cómo funcionan por dentro los perímetros de servicio de Google Cloud, cómo se evalúa cada petición, cómo se despliegan sin romper producción y qué no pueden hacer.
fecha: 2026-12-03
categoria: informatica
etiquetas: [seguridad, cloud, Google Cloud, exfiltración, zero trust, Terraform]
---

Imagina un bucket de Cloud Storage con los datos más delicados de una empresa. Tiene IAM bien
configurado: solo dos cuentas de servicio pueden leerlo, y ninguna persona. Un lunes, una de esas
cuentas de servicio aparece en un repositorio público porque alguien subió su clave JSON por
descuido. El martes, desde un servidor alquilado en la otra punta del mundo, alguien usa esa clave
para copiar el bucket entero a su propio proyecto. IAM no ha fallado: ha recibido una petición
autenticada, de una identidad con permiso, y la ha aceptado. Es exactamente lo que tenía que hacer.

Ese es el problema que resuelve **VPC Service Controls** (VPC-SC). En un centro de datos clásico,
la base de datos vive en una red privada y, para llegar a ella, primero hay que entrar en la red.
En la nube no. Un bucket o un dataset de BigQuery no está «enchufado» a ninguna red del cliente: se
llega a él a través de una API pública, `storage.googleapis.com` o `bigquery.googleapis.com`, que
es la misma para una máquina virtual dentro de la empresa, para el portátil de un empleado en su
casa y para el servidor de un atacante. **La API es el perímetro**, y antes de VPC-SC la única
puerta que tenía era la identidad.

He pasado unos días estudiando a fondo cómo funciona esto, y esta entrada es el resultado: una
visita guiada, bastante técnica, por la arquitectura de VPC-SC, la forma exacta en que decide si
una petición pasa, cómo se despliega sin tumbar producción, cómo se opera en el día a día y, sobre
todo, qué cosas no hace. Todo sale de la documentación pública de Google Cloud tal como está en
diciembre de 2026.

**El documento completo** está aquí: [*VPC Service Controls in Google Cloud: Architecture, Deployment
and Operation of Context-Aware Service Perimeters for Data Exfiltration Prevention*](../../papers/vpc-service-controls.pdf)
(PDF, 12 páginas, en inglés, en formato IEEE). Es un borrador sin revisión, escrito con el único
objetivo de aprender sobre el tema, así que puede contener errores. Si vas a apoyarte en algún detalle
de producto, compruébalo antes en la documentación de Google Cloud.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 390" role="img" aria-labelledby="d-vpcsc-concepto-t"><title id="d-vpcsc-concepto-t">Un perímetro de servicio en modo aplicado</title><defs><marker id="pv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="pva" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><text x="110" y="22" class="t-seccion t-medio">Fuera</text><text x="460" y="22" class="t-seccion t-medio">Dentro</text><text x="810" y="22" class="t-seccion t-medio">Fuera</text><rect x="280" y="36" width="360" height="314" rx="8" class="caja-acento discontinua"/><text x="460" y="58" class="t-titulo t-acento t-medio">Perímetro de servicio (aplicado)</text><rect x="310" y="72" width="300" height="70" rx="6" class="caja"/><text x="460" y="98" class="t-titulo t-medio">Proyecto A · datos</text><text x="460" y="117" class="t-tenue t-medio">BigQuery · Cloud Storage</text><rect x="310" y="168" width="300" height="78" rx="6" class="caja"/><text x="460" y="194" class="t-titulo t-medio">Proyecto B · cómputo</text><text x="460" y="213" class="t-tenue t-medio">GKE · Compute Engine</text><text x="460" y="229" class="t-tenue t-medio">red VPC miembro</text><path d="M460 168 V146" class="linea-acento" marker-end="url(#pva)"/><rect x="310" y="272" width="300" height="56" rx="6" class="caja"/><text x="460" y="295" class="t-titulo t-medio">VIP restringida</text><text x="460" y="313" class="t-tenue t-medio">199.36.153.4/30</text><path d="M460 272 V250" class="linea-acento" marker-end="url(#pva)"/><rect x="20" y="70" width="180" height="56" rx="6" class="caja"/><text x="110" y="93" class="t-titulo t-medio">Red corporativa</text><text x="110" y="111" class="t-tenue t-medio">nivel de acceso</text><rect x="20" y="176" width="180" height="56" rx="6" class="caja"/><text x="110" y="199" class="t-titulo t-medio">Atacante</text><text x="110" y="217" class="t-tenue t-medio">credencial robada</text><rect x="20" y="272" width="180" height="56" rx="6" class="caja"/><text x="110" y="295" class="t-titulo t-medio">On-premises</text><text x="110" y="313" class="t-tenue t-medio">Interconnect / VPN</text><rect x="720" y="70" width="180" height="56" rx="6" class="caja"/><text x="810" y="93" class="t-titulo t-medio">Proyecto de un socio</text><text x="810" y="111" class="t-tenue t-medio">regla de salida</text><rect x="720" y="176" width="180" height="56" rx="6" class="caja"/><text x="810" y="199" class="t-titulo t-medio">Bucket del atacante</text><text x="810" y="217" class="t-tenue t-medio">en otra organización</text><rect x="720" y="272" width="180" height="56" rx="6" class="caja"/><text x="810" y="295" class="t-titulo t-medio">API no permitida</text><text x="810" y="313" class="t-tenue t-medio">o no soportada</text><path d="M200 98 H306" class="linea-acento" marker-end="url(#pva)"/><path d="M200 204 L306 126" class="linea discontinua" marker-end="url(#pv)"/><text x="253" y="160" class="t-titulo t-medio">✕</text><path d="M200 300 H306" class="linea-acento" marker-end="url(#pva)"/><path d="M610 107 L716 98" class="linea-acento" marker-end="url(#pva)"/><path d="M610 207 L716 204" class="linea discontinua" marker-end="url(#pv)"/><text x="663" y="198" class="t-titulo t-medio">✕</text><path d="M610 300 L716 300" class="linea discontinua" marker-end="url(#pv)"/><text x="663" y="293" class="t-titulo t-medio">✕</text><path d="M240 374 H276" class="linea-acento"/><text x="284" y="378" class="t-tenue">petición permitida</text><path d="M470 374 H506" class="linea discontinua"/><text x="514" y="378" class="t-tenue">denegada con 403 y registrada</text></svg>
<figcaption>Un perímetro aplicado. Pasan las peticiones desde la red corporativa (gracias a un nivel de acceso), desde on-premises a través de la VIP restringida y hacia el proyecto de un socio (gracias a una regla de salida). Se deniegan la credencial robada usada desde fuera, la copia a un bucket ajeno y la llamada a una API que el perímetro no controla.</figcaption>
</figure>

## Por qué la identidad no basta

IAM responde a una pregunta muy concreta: **quién puede hacer qué sobre qué recurso**. No responde,
al menos de forma nativa, a otras dos preguntas que en seguridad de datos importan tanto como esa:
*desde dónde* se puede hacer, y *hacia dónde* pueden ir los datos.

Un ejemplo lo deja claro. Una identidad con `storage.objects.get` sobre un bucket del proyecto A y
`storage.objects.create` sobre un bucket del proyecto X puede copiar datos de A a X en una sola
llamada. IAM evalúa los dos permisos por separado, ve que los dos están concedidos y deja pasar la
copia. No tiene ninguna noción de que X pertenece a otra organización. Las condiciones de IAM añaden
algo de contexto, pero van pegadas a concesiones individuales, son fáciles de olvidar y no sirven
para expresar una frontera para todo un entorno.

Hay tres maneras recurrentes en que esto acaba mal:

- **Las credenciales se filtran.** Claves de cuentas de servicio subidas a repositorios, tokens
  robados del portátil de un desarrollador, runners de CI/CD comprometidos.
- **Las políticas de IAM derivan.** Un rol amplio que se concedió para una migración y nunca se
  retiró, o un bucket que alguien hizo legible para `allUsers` por error.
- **Los de dentro copian.** Un empleado con acceso legítimo, o código que se ejecuta con sus
  privilegios, copia datos a un proyecto o bucket que controla.

En los tres casos IAM recibe una petición formalmente válida y los datos salen. MITRE ATT&CK tiene
una técnica dedicada a la tercera, *Transfer Data to Cloud Account*[^t1537], precisamente porque usa
las propias APIs del proveedor y se camufla entre el tráfico legítimo.

VPC-SC añade una segunda comprobación, **independiente de IAM**. Permite dibujar *perímetros de
servicio* alrededor de grupos de proyectos, carpetas y redes VPC, y restringir un conjunto de
servicios de Google a esos perímetros. Cualquier petición que intente mover datos a través de la
frontera se deniega salvo que una regla explícita la permita, y esa decisión tiene en cuenta el
contexto: de qué red viene la petición, quién la hace, desde qué dispositivo y qué recursos toca.
Como la comprobación no depende de IAM, **el perímetro sigue protegiendo los datos aunque una
política de IAM esté mal o una credencial haya sido robada**. La petición del atacante del
principio llega desde fuera del perímetro, no coincide con ninguna regla y recibe un 403, por muchos
permisos que tenga el token.

| Control | Pregunta que responde | Ámbito | ¿Frena la exfiltración por API? |
|---|---|---|---|
| IAM (allow / deny) | Quién puede hacer qué sobre qué recurso | Cada concesión | A medias: confía en cualquier credencial válida |
| Organization Policy | Qué configuraciones están permitidas | Nodo de la jerarquía | Indirectamente (p. ej., impide buckets públicos) |
| Cortafuegos VPC / Cloud NGFW | Qué paquetes pueden circular entre extremos | Red VPC | No: no ve llamadas hechas desde fuera de la VPC |
| VPC Service Controls | Desde dónde y hacia dónde se puede usar una API protegida | Perímetro de proyectos, carpetas y VPC | Sí: es su razón de ser |

Esto encaja con la idea de *zero trust* que describe el NIST en la SP 800-207: sustituir la confianza
implícita por estar «dentro de la red» por decisiones petición a petición que combinan identidad,
estado del dispositivo y otras señales. VPC-SC aplica ese principio a las APIs de servicio. La
ubicación de red deja de ser un sí o un no y pasa a ser una señal más.

### Cómo lo resuelven otras nubes

No es un problema exclusivo de Google, pero cada proveedor lo ataca con piezas distintas. En AWS, el
patrón de *data perimeter* combina las políticas de control de servicio (SCP) y de recursos (RCP) de
AWS Organizations con políticas en los VPC endpoints, usando claves de condición como
`aws:PrincipalOrgID`, `aws:ResourceOrgID` o `aws:SourceVpce` para exigir identidades de confianza,
recursos de confianza y redes esperadas. Es un modelo repartido entre varias políticas, mientras que
VPC-SC concentra la frontera en un único objeto que evalúa la plataforma. En Azure, Private Link y
los cortafuegos de servicio restringen el acceso de red a los recursos PaaS, y la funcionalidad
*Network Security Perimeter* agrupa recursos tras una frontera común con reglas de entrada y salida,
que conceptualmente es lo más parecido a un perímetro de VPC-SC. Las equivalencias son imperfectas:
una regla de salida de VPC-SC, por ejemplo, no tiene un gemelo exacto en AWS, donde el mismo efecto
se consigue condicionando los permisos a la organización del recurso de destino.

## La arquitectura: cinco piezas

Toda la configuración de VPC-SC vive en **Access Context Manager**, un servicio a nivel de
organización que guarda tres tipos de objetos: *políticas de acceso*, que son contenedores; *niveles
de acceso*, que describen contextos de petición; y *perímetros de servicio*, que describen
fronteras. Da igual si se gestiona desde la consola, desde `gcloud` o desde Terraform: por debajo
todo es la API `accesscontextmanager.googleapis.com`. Y es la misma pieza que usan Identity-Aware
Proxy y Chrome Enterprise Premium, lo que tiene una consecuencia práctica que veremos al final: los
mismos niveles de acceso pueden proteger a la vez a las personas y a las APIs.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 330" role="img" aria-labelledby="d-vpcsc-objetos-t"><title id="d-vpcsc-objetos-t">Modelo de objetos de VPC Service Controls</title><defs><marker id="po" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker></defs><rect x="370" y="16" width="180" height="40" rx="6" class="caja-fondo"/><text x="460" y="41" class="t-titulo t-medio">Organización</text><rect x="130" y="92" width="270" height="46" rx="6" class="caja"/><text x="265" y="112" class="t-titulo t-medio">Política de acceso de la organización</text><text x="265" y="129" class="t-tenue t-medio">una por organización</text><rect x="520" y="92" width="270" height="46" rx="6" class="caja discontinua"/><text x="655" y="112" class="t-titulo t-medio">Políticas con ámbito</text><text x="655" y="129" class="t-tenue t-medio">sobre una carpeta o un proyecto</text><path d="M430 56 L300 90" class="linea" marker-end="url(#po)"/><path d="M490 56 L620 90" class="linea" marker-end="url(#po)"/><rect x="40" y="174" width="190" height="44" rx="6" class="caja"/><text x="135" y="194" class="t-titulo t-medio">Niveles de acceso</text><text x="135" y="210" class="t-tenue t-medio">básicos o personalizados</text><rect x="365" y="174" width="190" height="44" rx="6" class="caja-acento"/><text x="460" y="194" class="t-titulo t-acento t-medio">Perímetros regulares</text><text x="460" y="210" class="t-tenue t-medio">protegen recursos</text><rect x="690" y="174" width="190" height="44" rx="6" class="caja discontinua"/><text x="785" y="194" class="t-titulo t-medio">Puentes</text><text x="785" y="210" class="t-tenue t-medio">heredados, desaconsejados</text><path d="M240 138 L150 172" class="linea" marker-end="url(#po)"/><path d="M280 138 L430 172" class="linea" marker-end="url(#po)"/><path d="M330 138 L740 172" class="linea" marker-end="url(#po)"/><path d="M630 138 L500 172" class="linea discontinua" marker-end="url(#po)"/><rect x="20" y="258" width="200" height="56" rx="6" class="caja"/><text x="120" y="280" class="t-titulo t-medio">Miembros</text><text x="120" y="298" class="t-tenue t-medio">proyectos · VPC · carpetas</text><rect x="245" y="258" width="200" height="56" rx="6" class="caja"/><text x="345" y="280" class="t-titulo t-medio">Servicios restringidos</text><text x="345" y="298" class="t-tenue t-medio">storage, bigquery…</text><rect x="470" y="258" width="200" height="56" rx="6" class="caja"/><text x="570" y="280" class="t-titulo t-medio">Accesibles desde VPC</text><text x="570" y="298" class="t-tenue t-medio">y patrones de servicio</text><rect x="695" y="258" width="205" height="56" rx="6" class="caja"/><text x="797" y="280" class="t-titulo t-medio">Reglas de entrada/salida</text><text x="797" y="298" class="t-tenue t-medio">pueden citar niveles</text><path d="M420 218 L130 256" class="linea" marker-end="url(#po)"/><path d="M445 218 L350 256" class="linea" marker-end="url(#po)"/><path d="M475 218 L565 256" class="linea" marker-end="url(#po)"/><path d="M500 218 L790 256" class="linea" marker-end="url(#po)"/></svg>
<figcaption>El modelo de objetos. Cada organización tiene una política de acceso propia y puede tener políticas con ámbito para carpetas o proyectos. Cada política contiene niveles de acceso y perímetros. Un perímetro regular define sus miembros, los servicios que restringe, qué APIs pueden llamarse desde sus redes y las reglas de entrada y salida.</figcaption>
</figure>

### Políticas de acceso: una central y otras delegadas

La política de acceso es el contenedor de todo lo demás. Cada organización tiene exactamente una
política a nivel de organización y, por defecto, todos los perímetros viven en ella y los
administra un equipo central. Las **políticas con ámbito** (*scoped policies*) cuelgan de una
carpeta o un proyecto concreto y permiten delegar la administración de perímetros al equipo dueño
de esa parte de la jerarquía. Una política con ámbito solo puede contener recursos dentro de ese
ámbito, así que un administrador delegado no puede meter en su perímetro proyectos de otro equipo.
Lo habitual es empezar con la política de organización y añadir políticas con ámbito solo cuando
una unidad de negocio necesita autonomía.

### Perímetros de servicio

Un perímetro es una frontera con nombre que tiene dos listas: **miembros** y **servicios
restringidos**. Los miembros pueden ser proyectos, redes VPC y, desde septiembre de 2026, también
carpetas. Esto último cambia bastante el día a día: si el perímetro sigue a una carpeta, los
proyectos nuevos que se crean dentro se incorporan solos, sin tocar la configuración. Un proyecto
solo puede pertenecer a un perímetro regular a la vez, y la comunicación entre perímetros hay que
configurarla de forma explícita.

Los servicios restringidos son las APIs que el perímetro protege, identificadas por su nombre de
servicio: `storage.googleapis.com`, `bigquery.googleapis.com`, etc. **Solo los servicios de la lista
quedan sujetos al perímetro.** De ahí la recomendación más repetida de toda la documentación:
restringir *todos* los servicios soportados, no solo los que guardan datos. Un servicio que se queda
fuera de la lista puede convertirse en un camino de salida. Si el perímetro protege Cloud Storage
pero no Pub/Sub, una carga de trabajo comprometida puede leer el bucket (eso está permitido, está
dentro) y publicar su contenido en un tema de Pub/Sub de otra organización (eso nadie lo controla).

Hay dos tipos de perímetro. Los **regulares** protegen recursos. Los **puentes** (*perimeter
bridges*) conectan dos o más perímetros regulares para que sus proyectos se comuniquen en ambos
sentidos para los servicios que comparten. Los puentes son anteriores a las reglas de entrada y
salida y son toscos: todos los proyectos del puente ven a todos los demás. Google recomienda usar
reglas en los diseños nuevos.

### Servicios accesibles desde la VPC y patrones de servicio

Los servicios restringidos protegen las APIs *desde fuera*. Hay un ajuste complementario,
**servicios accesibles desde la VPC** (*VPC accessible services*), que controla qué APIs pueden
llamar *en absoluto* los clientes que están dentro de las redes del perímetro. Si se le da el valor
especial `RESTRICTED-SERVICES`, las máquinas y contenedores del perímetro solo pueden llamar a los
servicios que el propio perímetro protege, y no pueden usar una API sin proteger como vía de escape.
El recomendador de VPC-SC (en *preview* desde agosto de 2026) señala los perímetros que dejan este
ajuste sin configurar o cuya lista no coincide con la de servicios restringidos.

No todas las APIs de Google están integradas con VPC-SC, y a veces una carga de trabajo necesita
una que no lo está. Para eso existen los **patrones de servicio**, disponibles de forma general en
2026: permiten autorizar patrones de URL concretos de APIs no soportadas desde las redes del
perímetro, siempre que el tráfico vaya por la VIP privada o por un endpoint de Private Service
Connect con el paquete `all-apis`. Antes la elección era de todo o nada: o la VIP restringida, que
bloquea todas las APIs no soportadas, o la privada, que las deja pasar todas.

### Niveles de acceso

Un nivel de acceso es una descripción reutilizable de un contexto. Los **básicos** combinan con Y u
O condiciones como rangos de IP de origen (`ipSubnetworks`), regiones geográficas, identidades
(`members`), atributos del dispositivo y referencias a otros niveles. Los **personalizados** usan
CEL (*Common Expression Language*) para condiciones más expresivas, por ejemplo sobre atributos del
dispositivo que aporta *endpoint verification*.

Un nivel puede adjuntarse directamente al perímetro, y entonces cualquier petición que lo cumpla
entra en *todos* los servicios restringidos, o puede citarse desde una regla de entrada, que es
mucho más estrecho. La propia guía de resolución de problemas de Google recomienda lo segundo: un
nivel de acceso a nivel de perímetro es una puerta grande; una regla de entrada es una puerta con
nombre, identidad y lista de métodos.

### Reglas de entrada y salida

Las reglas de entrada (*ingress*) y salida (*egress*) son el mecanismo principal para permitir
comunicación controlada a través de la frontera. Y tienen una trampa conceptual en el nombre que
conviene desmontar cuanto antes: **la dirección se refiere a dónde están el cliente y los recursos
respecto al perímetro, no a hacia dónde se mueven los datos**.

- **Entrada**: un cliente que está *fuera* llama a un recurso que está *dentro*.
- **Salida**: un cliente o recurso que está *dentro* interactúa con un recurso que está *fuera*.

Así, una lectura de un bucket externo desde dentro del perímetro es una salida, aunque los datos
entren. Y la escritura de un runner externo en un bucket protegido es una entrada, aunque los datos
también entren.

<figure class="diagrama">
<svg viewBox="0 0 640 270" role="img" aria-labelledby="d-vpcsc-dir-t"><title id="d-vpcsc-dir-t">Dirección de las reglas de entrada y salida</title><defs><marker id="pd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><rect x="210" y="20" width="220" height="210" rx="8" class="caja-acento discontinua"/><text x="320" y="42" class="t-titulo t-acento t-medio">Perímetro</text><rect x="20" y="66" width="150" height="50" rx="6" class="caja"/><text x="95" y="88" class="t-titulo t-medio">Cliente</text><text x="95" y="105" class="t-tenue t-medio">fuera</text><rect x="245" y="66" width="150" height="50" rx="6" class="caja"/><text x="320" y="88" class="t-titulo t-medio">Recurso</text><text x="320" y="105" class="t-tenue t-medio">dentro</text><path d="M170 91 H241" class="linea-acento" marker-end="url(#pd)"/><text x="95" y="134" class="t-acento t-medio">ENTRADA</text><rect x="245" y="156" width="150" height="50" rx="6" class="caja"/><text x="320" y="178" class="t-titulo t-medio">Cliente</text><text x="320" y="195" class="t-tenue t-medio">dentro</text><rect x="470" y="156" width="150" height="50" rx="6" class="caja"/><text x="545" y="178" class="t-titulo t-medio">Recurso</text><text x="545" y="195" class="t-tenue t-medio">fuera</text><path d="M395 181 H466" class="linea-acento" marker-end="url(#pd)"/><text x="545" y="224" class="t-acento t-medio">SALIDA</text><text x="320" y="258" class="t-tenue t-medio">la flecha es la llamada, no el flujo de datos</text></svg>
<figcaption>La dirección de una regla depende de dónde está cada extremo respecto al perímetro. Una lectura desde dentro de un bucket externo es una salida, aunque los datos viajen hacia dentro.</figcaption>
</figure>

Cada regla tiene un bloque *from* y un bloque *to*. El *from* dice quién llama y desde dónde: un
`identityType` (`ANY_IDENTITY`, `ANY_USER_ACCOUNT` o `ANY_SERVICE_ACCOUNT`) o una lista explícita de
identidades, y una lista de orígenes que pueden ser niveles de acceso, proyectos, carpetas,
organizaciones, redes VPC o endpoints de Private Service Connect. El *to* dice a qué recursos se
puede llegar y qué operaciones se permiten, bien como nombres de servicio con selectores de método o
de permiso, bien como roles de IAM. Las versiones recientes admiten además grupos, identidades de
*workforce* y *workload* de terceros e identidades en formato SPIFFE.

| Bloque | Atributo | Significado |
|---|---|---|
| `ingressFrom` / `egressFrom` | `identityType` o `identities` | Quién llama. `ANY_IDENTITY` incluye llamadas sin autenticar[^anyidentity] |
| `ingressFrom` | `sources` | Nivel de acceso, proyecto, carpeta, organización, red VPC o endpoint PSC. Las entradas se combinan con O |
| `egressFrom` | `sources` + `sourceRestriction` | Lista de orígenes opcional; se ignora salvo con `SOURCE_RESTRICTION_ENABLED` |
| `ingressTo` / `egressTo` | `operations` o `roles` | Servicio con selectores de método o permiso, o roles de IAM |
| `ingressTo` | `resources` | Proyectos, carpetas u organización dentro del perímetro; `"*"` para todos |
| `egressTo` | `resources` / `externalResources` | Proyectos, carpetas u organizaciones externas; rutas de S3 o Azure para BigQuery Omni |

La lógica de combinación es la siguiente. Dentro de un bloque *from*, la condición de identidad y la
de origen tienen que cumplirse las dos, mientras que las entradas de `sources` son alternativas.
Una petición pasa si satisface *cualquier* regla. Si toca recursos a ambos lados de la frontera y el
cliente está fuera, necesita una regla de entrada para el cliente *y* una de salida para el recurso
externo. Y si hay varios perímetros implicados, todos tienen que permitirla.

Hay dos sutilezas que dan disgustos. La primera: usar una carpeta o una organización como origen
cubre también los recursos que cuelgan de ella y que no pueden meterse en un perímetro, así que se
concede más de lo que parece. La segunda: las referencias a proyectos borrados pueden desaparecer de
las reglas sin aviso, y eso cambia el comportamiento. Conviene comprobarlo cuando algo deja de
funcionar sin que nadie haya tocado nada.

### Modo aplicado y modo de prueba

Cada perímetro puede tener dos configuraciones. La **aplicada** (en la API, `status`) deniega las
peticiones que la violan. La **de prueba** o *dry run* (`spec`) se evalúa en una segunda pasada: las
violaciones se registran, pero nunca se bloquean. Por defecto, la configuración de prueba hereda la
aplicada; si se activa `useExplicitDryRunSpec`, se evalúa la que se haya escrito explícitamente.

Esto permite tres estados útiles. Un perímetro puede existir **solo en prueba**, que es el punto de
partida normal. Puede estar **solo aplicado**. Y puede estar en un estado **híbrido**, con una
configuración aplicada que protege producción mientras se prueba un cambio candidato en `spec`. Hay
una limitación que condiciona todos los planes de despliegue: **los niveles de acceso no tienen modo
de prueba**. Para probar un cambio en un nivel hay que crear un nivel nuevo y referenciarlo desde la
configuración de prueba.

## Cómo llegan las peticiones: conectividad privada

Un perímetro decide *si* una petición pasa. La conectividad privada decide *por dónde* llega esa
petición a Google. Para las cargas de trabajo en redes VPC y en on-premises hay que diseñar las dos
cosas a la vez. Si no, el tráfico sale por el camino público de Internet, llega a servicios que el
perímetro no controla o se deniega cuando nadie lo espera.

### La VIP restringida y la VIP privada

Private Google Access permite que máquinas sin IP pública lleguen a las APIs de Google. Para ello
hay dos dominios especiales con rangos de direcciones predecibles:

| Endpoint | Rango o forma | Qué sirve | Uso con VPC-SC |
|---|---|---|---|
| `restricted.googleapis.com` | `199.36.153.4/30` | Solo APIs soportadas por VPC-SC y sus dependencias | La opción por defecto dentro de un perímetro |
| `private.googleapis.com` | `199.36.153.8/30` | Casi todas las APIs de Google | Solo junto con patrones de servicio |
| Endpoint PSC, paquete `vpc-sc` | IP interna elegida | Lo mismo que la VIP restringida | Preferible donde PSC es el estándar |
| Endpoint PSC, paquete `all-apis` | IP interna elegida | Lo mismo que la VIP privada | Con patrones de servicio |

El rango de la VIP restringida no se anuncia a Internet[^novip] y solo sirve servicios integrados con
VPC-SC. Mandar todo el tráfico hacia las APIs de Google a esa VIP tiene un efecto secundario muy
útil: las cargas de trabajo **no pueden llegar a una API no soportada** que el perímetro no sabría
controlar. Es la red haciendo cumplir lo que el perímetro no ve.

### DNS, rutas y cortafuegos

Usar la VIP restringida exige tres piezas en *cada* red VPC del perímetro:

1. **DNS.** Una zona privada de Cloud DNS, o una *response policy*, que resuelve `*.googleapis.com`
   (y, si hace falta, `*.gcr.io` y `*.pkg.dev`) como `restricted.googleapis.com`, cuyos registros A
   son las cuatro direcciones de `199.36.153.4/30`.
2. **Ruta.** Una ruta que manda ese rango a la *default internet gateway*. Suena raro, pero en este
   caso el tráfico no sale de la red de Google.
3. **Cortafuegos.** Reglas de Cloud NGFW que permiten salida a `199.36.153.4/30` por TCP 443 y, en
   entornos endurecidos, deniegan cualquier otra salida.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 300" role="img" aria-labelledby="d-vpcsc-red-t"><title id="d-vpcsc-red-t">Conectividad privada hacia la VIP restringida</title><defs><marker id="pr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="pra" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><rect x="20" y="96" width="170" height="70" rx="6" class="caja-fondo"/><text x="105" y="124" class="t-titulo t-medio">On-premises</text><text x="105" y="142" class="t-tenue t-medio">Interconnect / HA VPN</text><path d="M190 131 H246" class="linea" marker-end="url(#pr)"/><rect x="250" y="20" width="400" height="230" rx="8" class="caja-acento discontinua"/><text x="450" y="42" class="t-titulo t-acento t-medio">VPC de aterrizaje (miembro del perímetro)</text><rect x="275" y="58" width="350" height="52" rx="6" class="caja"/><text x="290" y="79" class="t-titulo">1 · DNS</text><text x="290" y="97" class="t-tenue">*.googleapis.com → restricted.googleapis.com</text><rect x="275" y="122" width="350" height="52" rx="6" class="caja"/><text x="290" y="143" class="t-titulo">2 · Ruta</text><text x="290" y="161" class="t-tenue">199.36.153.4/30 → default internet gateway</text><rect x="275" y="186" width="350" height="52" rx="6" class="caja"/><text x="290" y="207" class="t-titulo">3 · Cloud NGFW</text><text x="290" y="225" class="t-tenue">salida solo a 199.36.153.4/30:443</text><rect x="730" y="96" width="170" height="70" rx="6" class="caja"/><text x="815" y="120" class="t-titulo t-medio">APIs de Google</text><text x="815" y="138" class="t-tenue t-medio">VIP restringida</text><text x="815" y="153" class="t-tenue t-medio">solo soportadas</text><path d="M625 148 L726 131" class="linea-acento" marker-end="url(#pra)"/><path d="M625 212 L726 152" class="linea-acento" marker-end="url(#pra)"/><text x="20" y="278" class="t-tenue">Cloud Router anuncia 199.36.153.4/30 hacia on-premises · el DNS local reenvía googleapis.com a un inbound forwarder de Cloud DNS</text></svg>
<figcaption>Conectividad privada desde on-premises y desde una VPC de aterrizaje. DNS, rutas y cortafuegos tienen que ser coherentes en todas las redes del perímetro; basta con que falte la zona DNS en una para que sus cargas de trabajo usen los endpoints públicos.</figcaption>
</figure>

El error operativo más típico es justo ese: configurar el perímetro con mimo y olvidarse de la zona
DNS en una red. Las cargas de esa red siguen funcionando, pero por los endpoints públicos, y según
el caso acaban denegadas o, peor, llamando a APIs que nadie controla. La solución sensata es
gestionar el DNS de `googleapis.com` de forma centralizada y como código.

### Private Service Connect

Los endpoints de **Private Service Connect** (PSC) para APIs de Google ofrecen lo mismo a través de
una IP interna que elige el cliente. El paquete `vpc-sc` equivale a la VIP restringida y el
`all-apis` a la privada. Desde junio de 2026, además, los endpoints PSC pueden citarse en la
configuración del perímetro y como orígenes en reglas de entrada y salida, de modo que una regla
puede distinguir el tráfico que llega por un endpoint concreto.

### Clientes híbridos y de otras nubes

Los clientes on-premises llegan a los servicios protegidos a través de Cloud Interconnect o HA VPN
hasta una VPC de aterrizaje. Esa red tiene que ser miembro del perímetro, el Cloud Router tiene que
anunciar `199.36.153.4/30` hacia on-premises y el DNS local tiene que reenviar las consultas de
`googleapis.com` a un *inbound forwarder* de Cloud DNS. Los clientes que llaman por Internet, como
una herramienta SaaS o una carga de trabajo en otra nube, están fuera del perímetro y necesitan
reglas de entrada que combinen un nivel de acceso con sus IPs públicas de salida y una cuenta de
servicio explícita.

## El modelo de amenazas

Antes de evaluar cualquier control de seguridad hay que decir contra qué protege y contra qué no.
Los **activos** son los datos y metadatos que guardan o procesan los servicios gestionados de
Google: objetos en Cloud Storage, tablas en BigQuery, secretos en Secret Manager, claves en Cloud
KMS, imágenes en Artifact Registry, modelos en Vertex AI. La **frontera de confianza** es el
conjunto de proyectos, carpetas y redes que la organización considera autorizados para guardar o
procesar una clase de datos. Lo que hace VPC-SC es convertir esa frontera abstracta en una que se
puede hacer cumplir.

Consideremos cuatro adversarios:

- **A1, credencial robada.** Un atacante externo con una credencial válida (una clave de cuenta de
  servicio filtrada, un *refresh token* de OAuth robado) que la usa desde su propia infraestructura.
  La petición llega desde fuera del perímetro y no coincide con ninguna regla de entrada ni nivel de
  acceso: se deniega, tenga el token los permisos de IAM que tenga.
- **A2, copia interna.** Alguien de dentro, malicioso o despistado, que copia datos a un proyecto
  personal o a un bucket público. La copia toca un recurso fuera de la frontera y necesita una regla
  de salida; sin ella, se deniega.
- **A3, carga de trabajo comprometida.** Código malicioso dentro del entorno, por ejemplo una
  dependencia con puerta trasera en un pod de GKE, que intenta mandar datos a una API externa. Los
  servicios accesibles desde la VPC y la VIP restringida le impiden llamar a APIs sin proteger, y
  las reglas de salida le impiden escribir en recursos externos de servicios protegidos.
- **A4, IAM mal configurado.** Un *binding* a `allUsers` o un rol demasiado amplio que expone datos
  sin que haya atacante activo. Un permiso público no sirve de nada a un cliente que está fuera del
  perímetro, porque la comprobación del perímetro va por su cuenta.

El modo de prueba añade, además, una capacidad de detección: las peticiones que un perímetro
candidato bloquearía aparecen en los logs y revelan patrones de acceso que nadie conocía. Algunas
organizaciones llegan a crear perímetros «trampa» alrededor de datos señuelo para detectar a quien
anda tanteando[^honeypot].

### Lo que VPC-SC no hace

Esta es la parte que más me interesa, porque es donde se cometen los errores de diseño. VPC-SC
**no controla el tráfico que no pasa por las APIs de Google**. Un atacante con una shell en una
máquina virtual puede mandar datos a cualquier servidor de Internet si nadie filtra la salida de
red. Tampoco protege los planos de datos que no pasan por la API, como las lecturas y escrituras
por NFS o SMB. No impide que un cliente autorizado que está dentro haga mal uso de los datos que
tiene permiso para leer: eso sigue siendo cosa de IAM y de la protección de datos. No cubre los
caminos de datos de Google Workspace, como Gmail o Docs. Y no detecta malware ni vulnerabilidades.

Dicho de otra forma: VPC-SC cierra una puerta concreta, la de las APIs, y la cierra muy bien. Las
demás puertas necesitan otras cerraduras, y sobre eso vuelvo al final.

## Cómo se evalúa una petición

Entender exactamente cómo se decide una petición es imprescindible para diseñar perímetros y, sobre
todo, para depurarlos a las tres de la mañana.

<figure class="diagrama">
<svg viewBox="0 0 640 540" role="img" aria-labelledby="d-vpcsc-eval-t"><title id="d-vpcsc-eval-t">Flujo de evaluación de una petición</title><defs><marker id="pe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="pea" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><rect x="190" y="16" width="260" height="40" rx="6" class="caja-fondo"/><text x="320" y="41" class="t-titulo t-medio">Petición a una API de Google</text><path d="M320 56 V76" class="linea" marker-end="url(#pe)"/><polygon points="180,110 320,78 460,110 320,142" class="caja"/><text x="320" y="107" class="t-medio">¿Servicio restringido</text><text x="320" y="122" class="t-medio">por el perímetro?</text><path d="M460 110 H496" class="linea" marker-end="url(#pe)"/><text x="472" y="102" class="t-tenue t-medio">no</text><rect x="500" y="92" width="120" height="36" rx="6" class="caja"/><text x="560" y="114" class="t-medio">solo IAM</text><path d="M320 142 V166" class="linea" marker-end="url(#pe)"/><text x="328" y="158" class="t-tenue">sí</text><polygon points="180,200 320,168 460,200 320,232" class="caja"/><text x="320" y="197" class="t-medio">¿Cliente y recursos en</text><text x="320" y="212" class="t-medio">el mismo perímetro?</text><path d="M460 200 H560 V444" class="linea-acento" marker-end="url(#pea)"/><text x="472" y="192" class="t-acento">sí</text><path d="M320 232 V256" class="linea" marker-end="url(#pe)"/><text x="328" y="248" class="t-tenue">no</text><polygon points="180,290 320,258 460,290 320,322" class="caja"/><text x="320" y="287" class="t-medio">Cliente fuera: ¿regla de</text><text x="320" y="302" class="t-medio">entrada o nivel de acceso?</text><path d="M320 322 V346" class="linea" marker-end="url(#pe)"/><text x="328" y="338" class="t-tenue">sí / no aplica</text><polygon points="180,380 320,348 460,380 320,412" class="caja"/><text x="320" y="377" class="t-medio">Recurso fuera: ¿regla</text><text x="320" y="392" class="t-medio">de salida que coincida?</text><path d="M320 412 V444" class="linea-acento" marker-end="url(#pea)"/><text x="328" y="432" class="t-acento">sí / no aplica</text><path d="M180 290 H85 V444" class="linea discontinua" marker-end="url(#pe)"/><path d="M180 380 H85" class="linea discontinua"/><text x="132" y="282" class="t-tenue t-medio">no</text><text x="132" y="372" class="t-tenue t-medio">no</text><rect x="20" y="448" width="130" height="44" rx="6" class="caja"/><text x="85" y="467" class="t-titulo t-medio">403 + registro</text><text x="85" y="483" class="t-tenue t-medio">de auditoría</text><rect x="210" y="448" width="220" height="44" rx="6" class="caja-acento"/><text x="320" y="475" class="t-titulo t-acento t-medio">Permitida por el perímetro</text><path d="M430 470 H496" class="linea-acento" marker-end="url(#pea)"/><rect x="500" y="448" width="120" height="44" rx="6" class="caja"/><text x="560" y="475" class="t-titulo t-medio">Evaluación IAM</text><text x="320" y="524" class="t-tenue t-medio">la configuración de prueba se evalúa en otra pasada que solo registra</text></svg>
<figcaption>Flujo simplificado para un perímetro. La decisión del perímetro es independiente de IAM y una petición tiene que pasar las dos. Si hay varios perímetros implicados, todos los que contienen algún recurso de la petición tienen que permitirla.</figcaption>
</figure>

Se puede enunciar con un poco más de precisión. Sea $R$ el conjunto de recursos implicados en una
petición, $c$ el contexto del cliente (identidad, origen de red, dispositivo) y $P$ un perímetro
que restringe el servicio de destino. Si $c$ y todos los recursos de $R$ están dentro de $P$, la
petición es interna y pasa a IAM. Si no, tiene que cumplir:

$$
c \text{ fuera de } P \;\Rightarrow\; \exists\, i \in \mathrm{Ingress}(P) \text{ que admite a } c,
$$

$$
\forall\, r \in R \setminus P:\; \exists\, e \in \mathrm{Egress}(P) \text{ que admite } (c, r).
$$

Es decir: al menos una regla de entrada si el cliente está fuera, y al menos una regla de salida por
cada recurso que esté fuera. Y aquí viene el detalle que más confunde. **Un cliente está «dentro»
cuando la petición sale de una red VPC miembro de $P$ o de un recurso de cómputo de un proyecto
miembro.** Una llamada desde Internet está siempre fuera, aunque quien la haga sea una cuenta de
servicio que pertenece a un proyecto del perímetro.

De ahí salen tres consecuencias prácticas:

1. **La pertenencia va por origen de red, no por identidad.** La cuenta de servicio de un proyecto
   del perímetro, usada desde el portátil de un desarrollador, está fuera. Es exactamente lo que
   frena al atacante de la clave filtrada.
2. **Los agentes de servicio de Google** que actúan en nombre de un servicio suelen hacerlo dentro
   del perímetro del recurso, pero algunas integraciones necesitan reglas explícitas, documentadas
   producto a producto.
3. **Las reglas se evalúan por petición, no por flujo de datos.** Una sola regla de salida puede
   permitir tanto *leer* de un bucket externo como *escribir* en él, según los métodos que liste.
   Por eso las reglas deben especificar siempre métodos o permisos, y no el comodín, cuando el
   servicio admite selección por método.

En modo de prueba, la configuración de `spec` se evalúa como si estuviera aplicada, y cualquier
petición que denegaría se registra con `dryRun: true`[^dryrun]. Los cambios en un perímetro pueden
tardar hasta 30 minutos en propagarse, así que las ventanas de observación deben empezar después de
ese retraso.

## Desplegarlo sin romper producción

VPC-SC es fácil de configurar y fácil de configurar mal. Un perímetro aplicado al que se le escapa
una dependencia puede romper los pipelines de producción en minutos. Por eso los equipos que lo usan
en serio tratan los cambios de perímetro como cambios de código, con un despliegue por fases.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 230" role="img" aria-labelledby="d-vpcsc-ciclo-t"><title id="d-vpcsc-ciclo-t">Ciclo de vida del despliegue de un perímetro</title><defs><marker id="pc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="pca" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><rect x="40" y="24" width="180" height="56" rx="6" class="caja"/><text x="130" y="48" class="t-titulo t-medio">1 · Descubrir</text><text x="130" y="65" class="t-tenue t-medio">activos y datos</text><rect x="260" y="24" width="180" height="56" rx="6" class="caja"/><text x="350" y="48" class="t-titulo t-medio">2 · Diseñar</text><text x="350" y="65" class="t-tenue t-medio">perímetros</text><rect x="480" y="24" width="180" height="56" rx="6" class="caja-acento"/><text x="570" y="48" class="t-titulo t-acento t-medio">3 · Dry run</text><text x="570" y="65" class="t-tenue t-medio">solo registra</text><rect x="700" y="24" width="180" height="56" rx="6" class="caja"/><text x="790" y="48" class="t-titulo t-medio">4 · Analizar</text><text x="790" y="65" class="t-tenue t-medio">violaciones</text><path d="M220 52 H256" class="linea" marker-end="url(#pc)"/><path d="M440 52 H476" class="linea" marker-end="url(#pc)"/><path d="M660 52 H696" class="linea" marker-end="url(#pc)"/><path d="M790 80 V136" class="linea" marker-end="url(#pc)"/><rect x="700" y="140" width="180" height="56" rx="6" class="caja"/><text x="790" y="164" class="t-titulo t-medio">5 · Refinar</text><text x="790" y="181" class="t-tenue t-medio">reglas</text><rect x="480" y="140" width="180" height="56" rx="6" class="caja"/><text x="570" y="164" class="t-titulo t-medio">6 · Aplicar</text><text x="570" y="181" class="t-tenue t-medio">spec → status</text><rect x="260" y="140" width="180" height="56" rx="6" class="caja"/><text x="350" y="164" class="t-titulo t-medio">7 · Operar</text><text x="350" y="181" class="t-tenue t-medio">y vigilar</text><path d="M700 168 H664" class="linea" marker-end="url(#pc)"/><path d="M480 168 H444" class="linea" marker-end="url(#pc)"/><path d="M730 140 L620 84" class="linea-acento discontinua" marker-end="url(#pca)"/><text x="690" y="112" class="t-acento">iterar</text><path d="M260 168 H130 V84" class="linea discontinua" marker-end="url(#pc)"/><text x="140" y="128" class="t-tenue">proyectos y servicios nuevos</text></svg>
<figcaption>El ciclo de vida de un perímetro. Prueba, análisis y refinado se repiten hasta que las violaciones esperadas son cero durante un periodo representativo; la operación devuelve al descubrimiento los proyectos y servicios nuevos.</figcaption>
</figure>

### Descubrir y clasificar

El primer paso es hacer inventario: qué proyectos hay, qué servicios usan y qué datos guardan. Cloud
Asset Inventory, las exportaciones de facturación y los escaneos de descubrimiento de Sensitive Data
Protection ayudan a localizar los proyectos con datos regulados o confidenciales. El resultado es
una clasificación de proyectos en **protegidos**, **de apoyo** (CI/CD, red compartida) y **sin
proteger** (sandboxes), junto con un mapa de los flujos entre proyectos y hacia fuera que tienen que
seguir funcionando.

### Elegir la topología

En la práctica dominan dos topologías. **Un perímetro grande** alrededor de todos los proyectos de
producción minimiza las reglas entre perímetros y es sencillo de operar, pero trata a todas las
cargas de producción como igual de fiables. **Varios perímetros pequeños**, por ejemplo uno por
unidad de negocio o dominio de datos, contienen el impacto de un proyecto comprometido y facilitan
la separación de funciones, a cambio de más reglas de entrada y salida. Un término medio habitual es
un perímetro por entorno y dominio de datos, más perímetros separados para plataformas compartidas
como logging o CI/CD. Los proyectos de desarrollo y sandbox suelen quedarse fuera de los perímetros
de producción, o en perímetros propios más relajados, para no estorbar a la experimentación.

Las **Shared VPC** merecen cuidado especial: el proyecto *host* y todos sus proyectos de servicio
deben ir en el mismo perímetro. Repartirlos entre perímetros distintos rompe servicios de formas muy
poco evidentes.

### Primeros pasos con gcloud

Para experimentar, o para un cambio de emergencia, `gcloud` es lo más rápido. Esto crea un nivel de
acceso a partir de un rango de IPs corporativas y un perímetro solo en modo de prueba que restringe
BigQuery y Cloud Storage en dos proyectos:

```yaml
# corp.yaml: especificación de un nivel de acceso básico
- ipSubnetworks:
    - 203.0.113.0/24
```

```bash
gcloud access-context-manager levels create corp \
  --title="IPs de salida corporativas" \
  --basic-level-spec=corp.yaml \
  --policy=$POLICY_ID

gcloud access-context-manager perimeters dry-run create data_prod \
  --perimeter-title="Datos de producción" \
  --perimeter-type=regular \
  --perimeter-resources=projects/111111111111,projects/222222222222 \
  --perimeter-restricted-services=bigquery.googleapis.com,storage.googleapis.com \
  --perimeter-enable-vpc-accessible-services \
  --perimeter-vpc-allowed-services=RESTRICTED-SERVICES \
  --policy=$POLICY_ID
```

Las reglas de entrada y salida se pasan como YAML. Esta permite a la cuenta de servicio de CI/CD,
llamando desde el nivel de acceso corporativo, crear objetos dentro del perímetro, y nada más:

```yaml
# ingress.yaml
- ingressFrom:
    identities:
      - serviceAccount:ci@ops-prj.iam.gserviceaccount.com
    sources:
      - accessLevel: accessPolicies/123/accessLevels/corp
  ingressTo:
    operations:
      - serviceName: storage.googleapis.com
        methodSelectors:
          - method: google.storage.objects.create
    resources:
      - projects/111111111111
```

```bash
gcloud access-context-manager perimeters dry-run update data_prod \
  --set-ingress-policies=ingress.yaml --policy=$POLICY_ID

# tras una ventana de observación limpia
gcloud access-context-manager perimeters dry-run enforce data_prod \
  --policy=$POLICY_ID
```

La lista de servicios que se pueden restringir, y si los sirve la VIP restringida, sale de
`gcloud access-context-manager supported-services list`.

### Perímetros como código con Terraform

En producción, los perímetros deberían vivir en Terraform, con los recursos
`google_access_context_manager_access_level` y `google_access_context_manager_service_perimeter`
del proveedor de Google. Primero, el nivel de acceso:

```hcl
locals {
  policy     = "accessPolicies/${var.policy_id}"
  corp_level = google_access_context_manager_access_level.corp.name
}

resource "google_access_context_manager_access_level" "corp" {
  parent = local.policy
  name   = "${local.policy}/accessLevels/corp"
  title  = "corp"

  basic {
    conditions {
      ip_subnetworks = var.corp_egress_cidrs
    }
  }
}
```

Después, un perímetro aplicado, con los servicios accesibles desde la VPC limitados a los
protegidos y la misma regla de entrada de antes:

```hcl
resource "google_access_context_manager_service_perimeter" "data_prod" {
  parent         = local.policy
  name           = "${local.policy}/servicePerimeters/data_prod"
  title          = "data_prod"
  perimeter_type = "PERIMETER_TYPE_REGULAR"

  status {
    resources           = var.protected_projects
    restricted_services = var.restricted_services

    vpc_accessible_services {
      enable_restriction = true
      allowed_services   = ["RESTRICTED-SERVICES"]
    }

    ingress_policies {
      ingress_from {
        identities = ["serviceAccount:${var.ci_sa}"]
        sources {
          access_level = local.corp_level
        }
      }
      ingress_to {
        resources = ["*"]
        operations {
          service_name = "storage.googleapis.com"
          method_selectors {
            method = "google.storage.objects.create"
          }
        }
      }
    }
  }
}
```

Las reglas de salida siguen la misma estructura. Lo interesante es cómo se ensaya un cambio: con
`use_explicit_dry_run_spec`, el bloque `spec` lleva la configuración candidata mientras `status`
mantiene la aplicada. Aquí se prueba permitir que la cuenta de servicio de un pipeline de datos lea
objetos del bucket de un socio en otro proyecto:

```hcl
  use_explicit_dry_run_spec = true

  spec {
    resources           = var.protected_projects
    restricted_services = var.restricted_services

    egress_policies {
      egress_from {
        identities = ["serviceAccount:${var.etl_sa}"]
      }
      egress_to {
        resources = ["projects/333333333333"]
        operations {
          service_name = "storage.googleapis.com"
          method_selectors {
            method = "google.storage.objects.get"
          }
        }
      }
    }
  }
```

Algunas recomendaciones que aprendes por las malas:

- **Una sola variable para los servicios restringidos**, que siga la lista de servicios soportados,
  para que las integraciones nuevas se adopten de forma deliberada y no por accidente.
- **La pertenencia de proyectos, o en línea o con recurso aparte, pero no las dos cosas.** Existe
  `google_access_context_manager_service_perimeter_resource` para gestionar miembros por separado,
  pero si se mezcla con la lista en línea, cada `apply` deshace lo del otro. Si se usa el recurso
  aparte, el perímetro necesita `lifecycle { ignore_changes = [status[0].resources] }`.
- **Las reglas de entrada y salida también tienen recursos propios**, muy cómodos cuando cada
  equipo de aplicación es dueño de sus reglas en su propio stack.
- **Promover de `spec` a `status` es un cambio revisado**, idealmente después de una comprobación
  automática de que las violaciones de prueba del perímetro llevan a cero el tiempo acordado.

### El pipeline también está sujeto al perímetro

La plataforma de infraestructura como código interactúa con los perímetros. El runner de Terraform,
sea un pool privado de Cloud Build, un runner de CI autoalojado o un servicio de orquestación de
Terraform, llama a APIs protegidas para crear recursos y para leer y escribir el estado en Cloud
Storage. Si se ejecuta fuera del perímetro, necesita una regla de entrada acotada a su cuenta de
servicio y a su origen de red. Si se ejecuta dentro, puede necesitar reglas de salida para llegar a
repositorios de artefactos o buckets de estado de otros perímetros.

Y hay una trampa clásica: **gestionar un perímetro desde un runner que está sujeto a ese perímetro
puede dejarte fuera**. Un cambio erróneo puede quitarle al runner justo el acceso que necesita para
revertirlo. Antes de aplicar el primer perímetro tiene que existir un procedimiento de emergencia
(*break-glass*), con una identidad de administración separada y un camino documentado por consola.

Dos detalles más de consola. Los administradores que navegan desde fuera del perímetro verán errores
en los recursos protegidos salvo que un nivel de acceso o una regla de entrada cubra su contexto;
por eso muchas organizaciones definen un nivel para sus IPs corporativas o sus dispositivos
gestionados. Y el error que devuelve la CLI ante una denegación de VPC-SC es
`Request is prohibited by organization's policy`, seguido de un identificador único. Conviene
enseñar a la gente a copiarlo entero cuando lo reporta, porque es la llave de todo el diagnóstico.

## Operación y diagnóstico

### Los logs de auditoría

Cada denegación, aplicada o de prueba, genera una entrada en Cloud Audit Logs de tipo
`VpcServiceControlAuditMetadata` en el proyecto del recurso protegido. Los campos que más sirven son
`violationReason`, `callerIp` y `callerNetwork`, `resourceNames`, `servicePerimeterName`, los
detalles de la violación de entrada o salida y `dryRun`. Un *sink* a nivel de organización que
exporte estas entradas a un proyecto central o a un SIEM es imprescindible, porque si no las
denegaciones quedan desperdigadas por cientos de proyectos. Esta consulta de Logs Explorer saca las
violaciones de prueba de un perímetro:

```text
protoPayload.metadata.@type="type.googleapis.com/google.cloud.audit.VpcServiceControlAuditMetadata"
protoPayload.metadata.dryRun=true
protoPayload.metadata.servicePerimeterName="accessPolicies/123/servicePerimeters/data_prod"
```

### Leer el motivo de la violación

El campo `violationReason` reduce la denegación a un puñado de causas. Leído junto con la red del
llamante y los recursos implicados, casi siempre señala la regla que falta:

| `violationReason` | Causa típica | Remedio |
|---|---|---|
| `NETWORK_NOT_IN_SAME_SERVICE_PERIMETER` | El cliente VPC y el proyecto de destino están a lados distintos de la frontera | Regla de entrada o salida; revisar dónde están el host y los proyectos de servicio de la Shared VPC |
| `RESOURCES_NOT_IN_SAME_SERVICE_PERIMETER` | Una petición toca recursos de perímetros distintos o de fuera | Regla de salida (o puente) para el recurso externo |
| `NO_MATCHING_ACCESS_LEVEL` | La IP, el dispositivo o la identidad no coinciden con ninguna regla ni nivel | Mejor una regla de entrada que un nivel para todo el perímetro |
| `SERVICE_NOT_ALLOWED_FROM_VPC` | La API no está entre los servicios accesibles desde la VPC, o el patrón de servicio está mal | Añadir el servicio o corregir el patrón de URL |

### El analizador y el panel de violaciones

Analizar logs a mano fue durante años el gran dolor de VPC-SC. Dos herramientas de consola,
disponibles de forma general en 2026, lo alivian mucho. El **analizador de violaciones** (*violation
analyzer*) toma el identificador único, o el token cifrado de diagnóstico que VPC-SC registra con
cada denegación, y genera un informe que muestra qué perímetros, reglas y niveles se evaluaron y por
qué falló cada uno, junto con reglas de mínimo privilegio sugeridas que se pueden aplicar desde la
misma página. Funciona también con denegaciones de prueba, lo que lo hace muy útil durante el
despliegue, y desde febrero de 2026 ya no exige activar la API de Policy Troubleshooter. Eso sí,
depende de la retención: si la entrada de log ha caducado, los detalles ya no están. El **panel de
violaciones** (*violation dashboard*) agrega las denegaciones de toda la organización por perímetro,
servicio, método y motivo, y sirve para ver tendencias y priorizar.

### Gestión de cambios y alertas

Los perímetros merecen el mismo trato que las políticas de cortafuegos en una red regulada: cada
cambio lo revisa una segunda persona, se prueba en modo *dry run* y se promueve en una ventana que
tenga en cuenta el retraso de propagación. Unas métricas basadas en logs sobre las denegaciones
aplicadas por perímetro, con alertas en la herramienta de guardia, detectan regresiones después de
un despliegue o de una versión nueva de una aplicación.

Pero no todas las denegaciones significan lo mismo. Un pico repentino de `NO_MATCHING_ACCESS_LEVEL`
desde IPs desconocidas no es un problema de configuración: puede ser alguien usando una credencial
robada. Eso tiene que ir al equipo de seguridad, no a la guardia de plataforma.

### Probar que el perímetro bloquea lo que debe

Los logs de *dry run* cuentan lo que *ha pasado*; no demuestran que el perímetro bloquee lo que
*debería*. Los equipos maduros añaden pruebas negativas que se ejecutan periódicamente y después de
cada cambio de perímetro. Por ejemplo:

- desde una máquina de un proyecto de pruebas sin proteger, intentar listar los objetos de un bucket
  protegido;
- desde una carga de trabajo dentro del perímetro, intentar copiar un objeto a un bucket de un
  proyecto canario de fuera;
- llamar a una API que no está entre los servicios accesibles desde la VPC.

Cada prueba debe fallar con una denegación de VPC-SC, y la prueba comprueba tanto el error como la
entrada de log correspondiente. Un conjunto de pruebas positivas, que cubra los flujos que las
reglas deben permitir, atrapa los cambios demasiado restrictivos antes que los usuarios. Con las dos
baterías en el pipeline, el perímetro deja de ser una configuración estática y pasa a ser un control
que se verifica de forma continua.

## Una capa entre varias

VPC-SC es un control de perímetro de datos. Funciona mejor cuando las capas que lo rodean están en
su sitio, y algunas de ellas son, directamente, requisitos para que funcione como se espera.

<figure class="diagrama">
<svg viewBox="0 0 640 430" role="img" aria-labelledby="d-vpcsc-capas-t"><title id="d-vpcsc-capas-t">Capas de defensa en profundidad en Google Cloud</title><rect x="20" y="16" width="600" height="50" rx="6" class="caja"/><text x="36" y="37" class="t-titulo">Gobierno</text><text x="36" y="55" class="t-tenue">jerarquía de recursos · Organization Policy · Assured Workloads</text><rect x="20" y="74" width="600" height="50" rx="6" class="caja"/><text x="36" y="95" class="t-titulo">Identidad y acceso</text><text x="36" y="113" class="t-tenue">IAM / Deny · Workload Identity Federation · PAM · IAP</text><rect x="20" y="132" width="600" height="50" rx="6" class="caja"/><text x="36" y="153" class="t-titulo">Red</text><text x="36" y="171" class="t-tenue">Cloud NGFW · Secure Web Proxy · Cloud Armor · PSC · Cloud NAT</text><rect x="20" y="190" width="600" height="50" rx="6" class="caja-acento"/><text x="36" y="211" class="t-titulo t-acento">Perímetro de datos</text><text x="36" y="229" class="t-tenue">VPC Service Controls · Access Context Manager · VIP restringida</text><rect x="20" y="248" width="600" height="50" rx="6" class="caja"/><text x="36" y="269" class="t-titulo">Protección de datos</text><text x="36" y="287" class="t-tenue">Cloud KMS / HSM / EKM · Sensitive Data Protection · Secret Manager</text><rect x="20" y="306" width="600" height="50" rx="6" class="caja"/><text x="36" y="327" class="t-titulo">Cargas de trabajo y cadena de suministro</text><text x="36" y="345" class="t-tenue">Binary Authorization · Artifact Analysis · GKE Security Posture</text><rect x="20" y="364" width="600" height="50" rx="6" class="caja"/><text x="36" y="385" class="t-titulo">Detección y respuesta</text><text x="36" y="403" class="t-tenue">Cloud Audit Logs · Security Command Center · SIEM / CNAPP</text></svg>
<figcaption>Defensa en profundidad. VPC-SC es la capa de perímetro de datos; las demás cubren riesgos de configuración, identidad, red, datos, cargas de trabajo y detección que un perímetro no puede ver.</figcaption>
</figure>

**Gobierno.** Una estructura de carpetas clara, que separe entornos, unidades de negocio y dominios
de datos, es la base tanto de la herencia de IAM como del diseño de perímetros, sobre todo ahora que
las carpetas pueden ser miembros. El servicio de Organization Policy pone barandillas de
configuración en toda la jerarquía, y varias restricciones complementan muy bien a VPC-SC: limitar
los miembros de IAM a los dominios de la organización, forzar el acceso uniforme a nivel de bucket y
la prevención de acceso público en Cloud Storage, prohibir la creación de claves de cuentas de
servicio, restringir las IPs externas en máquinas virtuales, restringir las ubicaciones de recursos
y exigir CMEK en los servicios elegidos.

**Identidad.** IAM sigue siendo la capa principal de autorización, y VPC-SC no sustituye al mínimo
privilegio. Las políticas de denegación de IAM bloquean permisos de alto riesgo en toda la
organización, y Privileged Access Manager da elevación temporal con aprobación y auditoría. Workload
Identity Federation, y Workload Identity en GKE, eliminan las claves de larga duración en CI/CD y en
otras nubes. Eso reduce justo el riesgo A1 que VPC-SC mitiga en el perímetro: los dos controles se
refuerzan. Y como Identity-Aware Proxy y Chrome Enterprise Premium usan los mismos niveles de acceso
de Access Context Manager, un único conjunto de definiciones de contexto protege a la vez a las
personas y a las APIs.

**Red.** VPC-SC gobierna las llamadas a APIs de Google; los controles de red gobiernan todo lo demás.
Cloud NGFW, con políticas jerárquicas, etiquetas seguras, objetos FQDN y de geolocalización y
prevención de intrusiones, debería limitar la salida de las máquinas a la VIP restringida y a una
lista explícita de destinos externos. Secure Web Proxy añade control por URL e inspección TLS para
el tráfico HTTP(S) saliente. **Sin estos controles, el adversario A3 se salta el perímetro entero
mandando los datos a cualquier servidor de Internet.** Para el tráfico entrante, Cloud Armor pone
WAF y protección DDoS delante de los balanceadores externos.

**Datos.** El cifrado con claves gestionadas por el cliente en Cloud KMS, Cloud HSM o Cloud External
Key Manager añade un control criptográfico independiente de IAM y de VPC-SC: desactivar una clave
deja los datos ilegibles. Meter el proyecto de KMS en el mismo perímetro que los datos y restringir
`cloudkms.googleapis.com` impide usar las claves desde fuera. Sensitive Data Protection descubre y
clasifica datos sensibles, lo que decide qué proyectos tienen que estar en un perímetro, y puede
desidentificar datos antes de compartirlos a través de una regla de salida.

**Cargas de trabajo.** Binary Authorization asegura que solo se despliegan en GKE y Cloud Run
imágenes firmadas y verificadas, lo que reduce la probabilidad de que haya código malicioso dentro
del perímetro. Artifact Analysis escanea vulnerabilidades y GKE Security Posture señala problemas de
configuración.

**Detección.** Los logs de auditoría, incluidos los de acceso a datos de los servicios sensibles, son
la base probatoria tanto del diagnóstico de VPC-SC como de cualquier investigación de seguridad.
Security Command Center aporta gestión de postura, detección de amenazas y cumplimiento, y quien ya
tenga una plataforma CNAPP o EDR de terceros puede cubrir esta capa con ella. Lo que importa es que
las denegaciones del perímetro y las desviaciones de configuración lleguen al mismo sitio que el
resto de señales de seguridad.

## Limitaciones y compromisos

**Cobertura.** VPC-SC solo protege los servicios integrados, y la integración va desde la
disponibilidad general sin limitaciones hasta la *preview* con restricciones documentadas. Algunos
métodos de servicios soportados no se pueden controlar y no todos los servicios admiten selectores
de método en las reglas. Cada servicio nuevo que adopta un equipo hay que comprobarlo contra la
página de productos soportados antes de meterlo en un perímetro.

**Granularidad.** Los recursos de un perímetro se identifican por proyecto (o carpeta), no por
etiqueta ni recurso individual. No se puede proteger un bucket y dejar abierto otro del mismo
proyecto. Eso obliga a que la organización de proyectos siga la sensibilidad de los datos, lo que a
veces significa partir proyectos que ya existen. Además, los comodines `ANY_USER_ACCOUNT` y
`ANY_SERVICE_ACCOUNT` no sirven para algunas operaciones, como las URLs firmadas de Cloud Storage o
la exportación de logs de un *sink* a Cloud Storage.

**Complejidad operativa.** Cada flujo legítimo que cruza la frontera se convierte en una regla
explícita. En organizaciones grandes, el número de reglas crece con el de integraciones, y las
reglas mal nombradas o sin documentar se convierten enseguida en deuda técnica. Los niveles de
acceso no tienen modo de prueba, los cambios tardan hasta media hora en propagarse y un cambio
aplicado que rompe un pipeline puede provocar un incidente. Son costes reales que hay que poner en
la balanza frente a la reducción de riesgo.

Los errores más comunes, con su remedio:

| Error | Cómo evitarlo |
|---|---|
| Restringir solo unos pocos servicios | Restringir todos los soportados y configurar los servicios accesibles desde la VPC |
| Falta la zona DNS en una VPC | Gestionar el DNS de `googleapis.com` de forma central y como código |
| Host y proyectos de servicio de una Shared VPC en perímetros distintos | Mantenerlos en el mismo perímetro |
| Usar carpetas u organizaciones como origen de reglas | Preferir proyectos y revisar el acceso implícito |
| Comodines de método en reglas de salida | Listar métodos o permisos de forma explícita |
| No hay camino de emergencia para los administradores | Identidad de administración separada y procedimiento documentado |
| Aplicar sin ventana de observación | *Dry run* hasta que las violaciones lleguen a cero durante un ciclo de negocio completo |

## Un diseño de referencia

Para aterrizar todo lo anterior, imaginemos una organización ficticia con tres líneas de negocio
sobre una plataforma común de Google Cloud, cada una con entornos de producción y no producción,
más servicios compartidos de red, logging, CI/CD y analítica. El diseño es ilustrativo; uno real
tiene que salir de los flujos de datos reales.

- **Jerarquía.** Una carpeta por línea de negocio, cada una con subcarpetas `prod` y `nonprod`, y
  una carpeta de plataforma para los servicios compartidos. Las carpetas son miembros de los
  perímetros, así que los proyectos nuevos heredan la protección.
- **Perímetros.** Uno aplicado por cada carpeta de producción, uno para la plataforma de analítica
  que recibe datos depurados de todas las líneas y uno para logging y herramientas de seguridad.
  Las carpetas de no producción comparten un único perímetro con una entrada más relajada para
  desarrolladores con dispositivos gestionados. Todos los servicios soportados están restringidos y
  los servicios accesibles desde la VPC se fijan en `RESTRICTED-SERVICES`.
- **Flujos entre perímetros.** Cada perímetro de producción tiene una regla de salida estrecha que
  deja a su cuenta de servicio de ETL escribir en datasets concretos de BigQuery del proyecto de
  analítica, y el perímetro de analítica tiene la regla de entrada correspondiente. Los *sinks* de
  logs de la organización escriben en el perímetro de logging mediante reglas dedicadas. Ningún
  puente.
- **Conectividad.** Cada perímetro de producción contiene su propio proyecto host de Shared VPC,
  porque una red VPC solo puede pertenecer a un perímetro. La conectividad híbrida termina en una
  VPC de aterrizaje del perímetro de plataforma, y el acceso desde on-premises a los datos de
  negocio usa reglas de entrada acotadas a esa red. Cloud DNS resuelve `*.googleapis.com` a la VIP
  restringida en todas las redes, y Cloud NGFW deniega cualquier otra salida que no pase por Secure
  Web Proxy.
- **Automatización.** Perímetros, niveles y reglas son stacks de Terraform del equipo de plataforma,
  con stacks de reglas por línea de negocio en los que los equipos de aplicación proponen cambios
  mediante *pull requests*. Cada cambio se aplica primero a `spec`; un trabajo programado informa de
  las violaciones de prueba y la promoción a `status` es un cambio revisado aparte.
- **Operación.** Las denegaciones se exportan al SIEM y a una métrica basada en logs con alertas; el
  analizador de violaciones forma parte del *runbook* de guardia, y el panel de violaciones se
  revisa cada mes junto con las sugerencias del recomendador.

El equilibrio que busca este diseño es entre el radio de impacto y el esfuerzo. Tres perímetros de
producción y un puñado de reglas bien documentadas son manejables para un equipo de plataforma
pequeño, y aun así impiden que una carga comprometida en una línea de negocio lea, a través de las
APIs de Google, los datos de otra.

## Para cerrar

VPC Service Controls cierra un hueco que la autorización basada en identidad deja abierto en los
servicios cloud que se consumen por API: el movimiento de datos a través de fronteras
organizativas con credenciales válidas. Al evaluar cada petición contra un perímetro sensible al
contexto, e independiente de IAM, mitiga con un único control centralizado las credenciales
robadas, las copias internas, las cargas comprometidas y los errores de IAM. Las novedades de 2026
(carpetas como miembros, endpoints de PSC en los perímetros, patrones de servicio, identidades de
terceros y SPIFFE, el recomendador, el analizador y el panel de violaciones) responden a muchas de
las objeciones operativas que se le hacían.

Pero no es una estrategia de seguridad completa, y creo que esa es la lección más importante.
Depende de que el DNS y las rutas estén bien, no ve el tráfico que no pasa por las APIs y su valor
se multiplica cuando se combina con barandillas de Organization Policy, identidades de carga sin
claves, filtrado de salida, cifrado con claves propias y detección centralizada. Tratado como
código, desplegado a través del modo de prueba y operado con buena telemetría, se convierte en una
base sólida para proteger datos sensibles en Google Cloud. Mal desplegado, es la forma más rápida
de tumbar producción un martes por la tarde.

[^t1537]: Técnica T1537 del MITRE ATT&CK. Su gracia, desde el punto de vista del atacante, es que no hace falta sacar nada por la red de la víctima: la copia ocurre entre dos cuentas del mismo proveedor, a través de su propia API, y en los logs parece una operación más.

[^anyidentity]: Es decir, `ANY_IDENTITY` en una regla de entrada deja pasar también peticiones anónimas que cumplan el resto de condiciones. Casi nunca es lo que se quiere.

[^novip]: Las direcciones de `199.36.153.4/30` solo son alcanzables desde dentro de la red de Google, a través de Private Google Access o de la conectividad híbrida. Desde Internet no llevan a ningún sitio.

[^honeypot]: Un perímetro trampa protege datos que nadie legítimo debería tocar nunca. Cualquier denegación en él es, por definición, sospechosa, lo que lo convierte en una alarma con muy pocos falsos positivos.

[^dryrun]: Un matiz: las peticiones que ya deniega la configuración aplicada pero que la de prueba permitiría no se registran como violaciones de prueba. El modo de prueba informa de lo que el cambio *añadiría* a las denegaciones, no de lo que quitaría.
