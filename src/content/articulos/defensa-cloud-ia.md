---
titulo: "Un CVE el viernes a las cinco: cómo cambia la IA la seguridad en la nube"
resumen: Si mañana se duplica el número de avisos de seguridad, ¿qué parte del equipo se atasca primero? Qué sabemos de la velocidad de los nuevos fallos, cómo reducir la exposición antes de tener un parche y qué necesita una guardia para tomar decisiones sin depender de que alguien conteste al teléfono.
fecha: 2026-12-15
categoria: informatica
etiquetas: [seguridad, cloud, IA agéntica, CVE, operaciones, SRE, respuesta a incidentes]
---

El viernes a las cinco de la tarde un fabricante comunica que hay un problema serio en un componente que usamos. A las siete, el equipo termina de actualizar todas las máquinas que lo ejecutan. El despliegue acaba en verde y se cierra la incidencia.

A la una de la madrugada aumenta la carga. La nube hace lo que hemos pagado para que haga: arranca otra máquina. **¿De qué imagen la arranca?**

Si es de la del jueves, acabamos de poner en producción, sin que nadie toque nada, el mismo problema que habíamos resuelto seis horas antes.

La historia es ficticia. Me interesa porque para que ocurra no hace falta que falle el parche, que alguien se salte un procedimiento o que el atacante sea especialmente listo. Basta con que «todas las máquinas» signifique las que existían a las siete. En la nube también hay que corregir las que todavía no existen.

Cuando escribí sobre [ARTEX](../artex-anatomia-de-un-atacante-agentico/) me quedé pensando en la velocidad a la que un agente puede tomar decisiones. Ahora me preocupa también la otra punta del problema. Si utilizamos IA para revisar más código y encontramos más defectos, **¿quién tiene tiempo para comprobar cuáles nos afectan, corregirlos y asegurarse de que la corrección sigue allí mañana?**

- [Documento IEEE en español](../../papers/defensa-cloud-ia.pdf) · Mantener los sistemas al día cuando la IA acelera el hallazgo y la explotación de vulnerabilidades.
- [Full IEEE paper in English](../../papers/defensa-cloud-ia-en.pdf) · Cloud Operations Under AI-Assisted Threats.
- [Presentación para una sesión de equipo](../../papers/defensa-cloud-ia-presentacion.pdf) · Incluye un simulacro de guardia.
- Datos de los ejercicios: [exposición durante 24 horas](../../papers/defensa-cloud-ia-exposicion.csv) y [tiempo de reacción en segundos](../../papers/defensa-cloud-ia.csv).

Son borradores sin revisión por pares. Los datos que cito proceden de informes públicos; las empresas, turnos y duraciones de los ejercicios son inventados. No son resultados de pruebas de intrusión ni mediciones de proveedores.

## ¿Se descubren los fallos más deprisa?

Hay una pequeña trampa en la pregunta. En una base de datos pública puedo contar los CVE que se publicaron el martes. Lo que casi nunca puedo contar es cuántos fallos se descubrieron el martes. Quizá uno llevaba tres meses en manos del fabricante y otro se estaba utilizando antes de que su autor supiera que existía.[^cve]

[^cve]: El [programa CVE](https://www.cve.org/About/Process) distingue entre reservar un identificador y publicar el registro. Tampoco hay que esperar al número si el fabricante ya ha descrito qué versiones están afectadas y qué hacer.

Hay tres piezas de información que sí me parecen útiles para tomar decisiones.

**La primera es lo que cuentan quienes mantienen el software.** En marzo, [Mozilla explicó cómo trabajó con Anthropic](https://www.firefox.com/en-US/blog/hardening-firefox-anthropic-red-team/). De la colaboración salieron 22 CVE, con 14 fallos de gravedad alta. A las pocas horas de recibir los informes ya estaban integrando correcciones. Un detalle importante: los informes traían casos mínimos con los que sus ingenieros podían verificar el problema. No recibieron una montaña de conjeturas que alguien tenía que investigar desde cero.

[En octubre, Mozilla contaba](https://www.firefox.com/en-US/blog/defending-patch-gap/) que había distribuido más de siete veces las correcciones de seguridad del periodo comparable de 2025 y que había pasado a publicar versiones semanales. No puedo deducir de ahí que una IA encuentre cualquier fallo siete veces más deprisa. Sí puedo ver que el equipo que los corrige ha tenido que cambiar la forma de entregar el software.

**La segunda es el volumen.** Entre enero y noviembre de 2026, NVD publicó 107.066 CVE, según [el recuento que hizo Stingrai](https://www.stingrai.io/blog/cve-statistics-2026) sobre sus ficheros. En todo 2025 fueron 48.150. Enero cerró con 4.302 y noviembre con 17.226: unos 320 al día de media. El análisis no ha seguido el ritmo. Más de la mitad de los CVE del año seguía aplazada o pendiente de revisión en NVD, y el 86 % no tenía una puntuación CVSS de NVD. Recibimos más avisos que nunca y con menos datos por aviso.

[Google Threat Intelligence Group](https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era) contó 5.045 vulnerabilidades divulgadas en enero y 10.740 en agosto. En su seguimiento, la media mensual de vulnerabilidades distintas observadas en explotación pasó de 10,5 en 2025 a 18 entre enero y agosto de 2026. La proporción explotada sigue siendo pequeña, más o menos una de cada 431, y las políticas de asignación de CVE de algunos ecosistemas inflan la cuenta: solo las que mencionan el núcleo de Linux sumaron unas 5.000 en ocho meses. No todo el aumento se puede atribuir a los modelos.

Hay un detalle del informe de GTIG que me parece más importante que el total. Su hipótesis es que a los atacantes les sale más a cuenta usar modelos para comparar versiones, leer parches y adaptar pruebas de concepto de fallos ya publicados que buscar fallos nuevos. Si es así, el parche que publica el fabricante el viernes también es la pista que le da al atacante.

**La tercera es la que cambia la guardia.** En su [informe del tercer trimestre de 2026](https://www.rapid7.com/cdn/assets/blt20640bc72ef8a6ec/6acf7d9912c245747a5659e5/Q3_Threat_landscape_Report.pdf), Rapid7 sitúa en tres días la media entre divulgación y explotación en su seguimiento de vulnerabilidades con CVSS de 7 a 10. El 71 % de la explotación que siguieron ocurrió en los siete primeros días.

Con otra población, [VulnCheck observó](https://www.csoonline.com/article/4230247/ai-accelerates-n-day-attacks-as-flaw-disclosures-and-exploits-double.html) que la mediana entre la publicación y la explotación confirmada bajó de 120 días en 2025 a 80 en el primer semestre de 2026. Las dos cifras no se contradicen: una mira solo lo grave que se explotó pronto y la otra toda la explotación confirmada.

Merece la pena leer la frase de Rapid7 al revés. No dice que, de cada cien CVE que se publiquen mañana, se vayan a explotar 71 esta semana. Y una media de tres días tampoco quiere decir que el del viernes pueda esperar al lunes. Si mi única opción para cambiar producción es el segundo martes del mes, hay una parte del problema para la que he decidido de antemano que no voy a llegar.

## El tiempo que sí podemos recuperar

Para un único fallo apuntaría al menos estas fechas, aunque varias queden en blanco:

| Momento | Pregunta que contesta |
| --- | --- |
| Descubrimiento | ¿Desde cuándo conoce alguien el defecto? |
| Aviso utilizable | ¿Desde cuándo podíamos decidir algo en nuestra organización? |
| Primera explotación conocida | ¿Qué evidencia hay de que se está utilizando? ¿Es local o de terceros? |
| Corrección disponible | ¿Hay una solución soportada para nuestra versión concreta? |
| Protección verificada | ¿Desde cuándo hemos comprobado que la vía de exposición está cerrada? |
| Corrección permanente | ¿Se han actualizado también las plantillas, las reservas y los despliegues futuros? |

No hay que dar por hecho ese orden. Puede haber explotación antes del aviso. Podemos proteger temporalmente un servicio antes de que exista un parche. Y el paquete de nuestra distribución puede llevar la corrección sin cambiar al número de versión que aparece en las noticias.

Me interesa especialmente el tiempo entre el aviso utilizable y la protección verificada. Si tardamos cuatro horas en averiguar quién lleva una aplicación, dos en conseguir que nos autoricen a cambiarla y diez minutos en actualizarla, pagar por un sistema que la actualice en cinco minutos nos ahorra cinco minutos.

## ¿Qué cambia aunque mañana desaparezcan ARTEX y Shannon?

Un programa ya podía repetir una operación muchas veces antes de que existieran los modelos de lenguaje. Ahora se le puede encargar también que interprete una respuesta inesperada, reparta trabajo y decida cómo continuar. Esa facultad se puede usar tanto para revisar una aplicación propia como para abusar de una cuenta ajena. [Hay incidentes investigados con ARTEX](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks); [Keygraph describe Shannon](https://github.com/KeygraphHQ/shannon) como una herramienta de evaluación de aplicaciones que puede modificar su estado. No son el mismo tipo de evidencia.

[Unit 42 siguió](https://unit42.paloaltonetworks.com/autonomous-ai-agent-threat-campaigns/) entre julio y septiembre de 2026 más de diez campañas con agentes autónomos. En todas entraron por una *web shell* instalada en una aplicación web vulnerable. Lo que llama la atención en su descripción es que no había técnicas nuevas: eran las de un intruso competente, con herramientas de código abierto, pero ejecutando cientos de comandos en pocos minutos y probando otra escalada de privilegios en cuanto fallaba la anterior. Si eso es lo que viene, la parte del ataque que más ha cambiado es la que antes nos daba tiempo para reaccionar.

Supongamos que en los registros no queda ninguna pista sobre qué programa tomó la decisión. ¿Qué defensas seguirían funcionando?

### Si la cuenta es buena y la petición no

Separaría la cuenta de trabajo de la de administración, usaría autenticación resistente al *phishing* y daría privilegios elevados para una tarea y un periodo concretos. Al revisar una carga de trabajo me fijaría también en quién puede cambiar el código que se ejecuta con su identidad. Una credencial que dura diez minutos sirve de poco si un proceso que no debería tenerla puede pedir otra cada vez que caduca.

En soporte haría una prueba bastante menos sofisticada. Si alguien pide recuperar una cuenta de administración porque «está de viaje y ha perdido el móvil», ¿a qué número llamamos para comprobarlo? Si nos lo da la misma persona que pide el cambio, una voz convincente y una buena historia pesan demasiado. El canal de verificación tiene que existir antes de la llamada, igual que la vía de emergencia para el día que falle de verdad el proveedor de identidad.

### Si la aplicación hace exactamente lo que le piden

Una gestoría encarga las facturas de una empresa. El trabajo queda en cola. Antes de que se prepare el fichero, termina el contrato de la gestoría. ¿Se lo entregamos?

La respuesta depende del contrato. Si el derecho debe seguir vigente al descargar, hay que comprobarlo en la entrega. Cerrar la sesión del portal puede no cancelar lo que ya está en la cola. Tampoco garantiza que deje de funcionar un enlace de descarga que tenga validez propia.

Prepararía dos empresas ficticias y datos marcados. Una tiene que seguir recibiendo lo suyo. La otra no debe poder recoger el lote una vez retirado el permiso. Miraría el resultado desde el lado de quien recibe el fichero: un error en pantalla y un ZIP disponible al mismo tiempo son perfectamente compatibles. No hace falta que nadie publique un CVE para hacer esta prueba.

### Si una parte de la nube deja de ser fiable

Separaría las interfaces de administración de las públicas, limitaría las comunicaciones entre servicios y los destinos a los que cada uno puede enviar información. Quien genera los datos no necesita, por ese motivo, poder publicarlos, cambiar los permisos de acceso y borrar las pruebas. Las copias de recuperación y la auditoría merecen una administración separada. Una vez al trimestre, por ejemplo, probaría a recuperar una operación completa sin depender de la identidad habitual.

Hay una comprobación sencilla que haría en AWS, Azure o Google Cloud. Leer un objeto sintético desde el servicio, apuntar la hora y pedir a quien esté de guardia que localice la lectura en la consola que usa de verdad. [CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html), [los registros de Blob Storage](https://learn.microsoft.com/en-us/azure/storage/blobs/monitor-blob-storage-reference) y [Data Access de Cloud Storage](https://docs.cloud.google.com/storage/docs/audit-logging) distinguen lo que ocurre sobre los datos de lo que ocurre en la administración. Que vea quién cambió el permiso no implica que vea quién lo usó.

## La reunión del lunes que cambiaría primero

En lugar de empezar proyectando el número de vulnerabilidades abiertas, elegiría una operación importante: cobrar, publicar una versión o recuperar una cuenta. Pediría al equipo que me enseñase dónde se ejecuta, qué artefacto está activo, qué lo vuelve a crear si falla, quién puede tomar una decisión sobre él un sábado y cuánto hace que comprobamos todo eso.

La lista de materiales de software, la **SBOM**, ayuda a saber qué contiene una compilación. Para el aviso del viernes necesito unirla al despliegue que está atendiendo tráfico. Si el proveedor explica que una configuración determinada no está afectada, guardaré esa explicación junto con la condición. El día que alguien cambie la configuración, hay que volver a evaluar el caso.

Con esa información ya se puede decidir qué hacer con un aviso:

- **Hay indicios en nuestros sistemas.** Abro una investigación y reduzco la exposición en paralelo. Actualizar ahora no me dice qué ocurrió ayer.
- **La versión está afectada, es accesible y existe explotación conocida.** Activo la vía urgente. Si no hay parche, valoro la mitigación del fabricante, retirar la función o aislar el servicio. Compruebo también que sigue funcionando lo que decidimos mantener.
- **No sé si estamos afectados.** Asigno a alguien y una hora para resolverlo. Si es el servicio de identidad, puedo tomar una precaución mientras tanto. No lo pinto de verde porque falte el dato.
- **Tenemos evidencia de que no aplica.** Registro por qué, hasta cuándo vale la explicación y qué cambio la invalidaría.

[CVSS](https://www.first.org/cvss/v4-0/user-guide) me ayuda a entender la gravedad técnica. [EPSS](https://www.first.org/epss/faq.html) estima la probabilidad de explotación en el mundo en los próximos treinta días. [KEV, de CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), recoge vulnerabilidades cuya explotación ya se conoce. Ninguno sabe si la máquina que usamos para recuperar la facturación está apagada, desatendida y preparada para arrancar con la versión del jueves.

## Qué significa «hemos terminado»

Volvamos al viernes. Este es el resultado de un simulacro de 24 horas con cuatro servicios. Las letras son simplemente nombres; no corresponden a proveedores reales.

<figure class="diagrama ancho">
<svg viewBox="0 0 840 309" role="img" aria-labelledby="di-exp-t"><title id="di-exp-t">A está expuesto cuatro horas y luego mitigado hasta la corrección. B se aísla a las diez horas. C vuelve a estar expuesto entre la hora ocho y la doce. De D faltan seis horas de evidencia antes de tres horas de exposición confirmada.</title><defs><pattern id="rayado-mitigacion" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M-1 1L1 -1M0 7L7 0M6 8L8 6" class="linea"/></pattern></defs><text x="22" y="23" class="t-seccion">Horas desde el aviso</text><g class="t-medio"><text x="180" y="51">0</text><text x="284" y="51">4</text><text x="388" y="51">8</text><text x="492" y="51">12</text><text x="596" y="51">16</text><text x="700" y="51">20</text><text x="804" y="51">24</text></g><path class="rejilla" d="M180 58V237M284 58V237M388 58V237M492 58V237M596 58V237M700 58V237M804 58V237"/><g class="t-titulo"><text x="22" y="87">A · Pasarela</text><text x="22" y="131">B · Equipo antiguo</text><text x="22" y="175">C · Autoescalado</text><text x="22" y="219">D · Gestionado</text></g><path class="relleno-acento" d="M180 69h104v24H180zM180 113h260v24H180zM180 157h52v24H180zM388 157h104v24H388zM336 201h78v24H336z"/><path fill="url(#rayado-mitigacion)" d="M284 69h260v24H284zM440 113h364v24H440zM414 201h390v24H414z"/><path class="barra" d="M544 69h260v24H544zM232 157h156v24H232zM492 157h312v24H492z"/><rect x="180" y="201" width="156" height="24" class="linea discontinua"/><text x="258" y="217" class="t-medio">sin datos</text><rect x="22" y="265" width="32" height="15" class="relleno-acento"/><text x="65" y="277">Exposición confirmada</text><rect x="259" y="265" width="32" height="15" fill="url(#rayado-mitigacion)"/><text x="302" y="277">Mitigación verificada</text><rect x="509" y="265" width="32" height="15" class="barra"/><text x="552" y="277">Corregido</text><rect x="681" y="265" width="32" height="15" class="linea discontinua"/><text x="724" y="277">Sin datos</text></svg>
<figcaption>La segunda franja roja de C es la máquina que arrancó de madrugada. Si solo apuntamos la fecha del primer cierre, esas cuatro horas desaparecen de la estadística.</figcaption>
</figure>

La pasarela A queda protegida a las cuatro horas, aunque el parche no se termina de instalar hasta la hora 14. Para el equipo antiguo B no hay parche y conseguimos aislarlo en la hora 10. C es el caso del principio. El proveedor de D tarda seis horas en contestar y solo confirma la situación de ese momento. Tres horas después se comprueba la mitigación.

La suma es **23 horas-servicio de exposición confirmada y otras seis que no podemos clasificar**. Si D estuvo expuesto desde el principio, serían 29. No he sumado máquinas ni he supuesto que una hora de facturación y una de la web de la cafetería valgan lo mismo. Para tomar decisiones separaría los servicios por impacto.

Al terminar el día no queda ninguna vía de las estudiadas abierta y, sin embargo, dos servicios siguen dependiendo de una mitigación. Alguien tiene que mantenerla, comprobarla y retirarla cuando se corrija el problema. La fecha de revisión no puede ser un temporizador que vuelva a abrir el acceso mientras dormimos.

### Dos maneras de cambiar producción

Parchear más a menudo también es cambiar producción más a menudo, y cada cambio puede tumbar algo. En [la encuesta de PagerDuty](https://investor.pagerduty.com/news/news-details/2026/PagerDuty-Survey-IT-Decision-Makers-Identify-Rushed-Patches-Aging-Systems-and-AI-As-Spark-for-2026-Technology-Outages-Firestorm/default.aspx) publicada ayer, el 48 % de los responsables de TI consultados situó los parches urgentes entre las dos causas principales de las caídas de finales de noviembre. Son cien personas en Estados Unidos y la encuesta la paga una empresa que vende gestión de incidentes, así que no la tomaría como una medida. Pero encaja con [el informe de PDQ](https://www.pdq.com/blog/state-of-system-administration-2026/) sobre más de mil administradores de sistemas: aplicar parches a tiempo es la tarea diaria que más tiempo les consume y la mitad dice ir siempre por detrás.

Mantendría una vía ordinaria frecuente y otra urgente ensayada. En la segunda estaría decidido de antemano qué puede hacer la guardia, sobre qué recursos, con qué pruebas y cuándo parar. En ambas desplegaría primero en una muestra representativa. Si al actualizar el sistema de cobros aparece un cargo duplicado, paramos aunque todos los indicadores HTTP estén en verde.

También ensayaría el camino de vuelta. Si deshacer el cambio devuelve una versión vulnerable, necesito una alternativa: restringir la función afectada mientras recupero servicio, por ejemplo. Y si acabo de cambiar datos de manera irreversible, «volver a desplegar la imagen anterior» puede no ser un plan de recuperación.

Antes de cerrar haría arrancar una réplica nueva y probaría la región de reserva. Es una forma bastante barata de descubrir si el próximo turno va a heredar mi trabajo.

## ¿Y a quién le toca hacer todo esto?

Imaginemos que entran 120 avisos a la semana. Después de agrupar duplicados, comprobar versiones y descartar lo que no aplica, quedan 18 cambios. A dos horas de ingeniería por cambio hacen falta 36 horas. Si entre todos hemos reservado 24, **la cola crece seis cambios cada semana**. Incluso con un asistente que nos redacte gratis e instantáneamente los 120 informes.

Ahí hay una decisión de dirección. Se puede reservar más capacidad, invertir en una imagen común que reduzca el número de cambios o dejar de mantener versiones que nadie necesita. Encargarle al de guardia que «esté más atento» no hace aparecer las doce horas.

Con NVD publicando más de 4.000 CVE por semana en otoño, los 120 avisos del ejemplo dependen sobre todo de cuántos componentes y versiones distintos tengamos en producción. Esa es la cifra que sí podemos bajar.

| Función | Qué necesito que decida |
| --- | --- |
| Seguridad | Qué sabemos de la amenaza, si hay indicios propios y qué periodo investigar. |
| Responsable del servicio | Si nos afecta, qué operación de cliente hay que preservar y cómo comprobarla. |
| Plataforma y sistemas | Cómo limitar el impacto, desplegar, parar y recuperar también las reservas. |
| Dirección del incidente | Quién cambia qué, qué decisiones se contradicen y cuándo volver a informar. |
| Responsable de negocio | Qué interrupción es asumible y quién financia o acepta temporalmente el riesgo restante. |

No hacen falta cinco departamentos. En un equipo pequeño se acumulan funciones. Lo peligroso es que la única persona que sabe cómo recuperar el sistema sea también la única que puede autorizar el cambio, revisar el resultado y responder al cliente.

### El relevo que me gustaría recibir

> Pasarela A: restricción solicitada, aún sin comprobar. De B se ocupa plataforma. C: falta probar con una réplica nueva. D: seguimos esperando al proveedor. Hay indicios en A y se ha abierto investigación aparte. Próxima decisión a las 18:30.

A partir de ahí sé qué falta, dónde mirar y cuándo tengo que volver a hablar con alguien. Quien entra confirma que tiene acceso a las pruebas y acepta el relevo. Si no hay nadie al otro lado, cambiar el nombre del responsable en la incidencia no arregla el turno.

Reservaría el teléfono para sucesos sobre los que haya que actuar ahora. Revisaría las noches interrumpidas, los avisos que permitieron tomar alguna decisión y el tiempo que quedó para evitar la siguiente urgencia. Haría que el suplente dirija el simulacro y que la persona experta observe. Y dejaría tiempo para descansar después de una noche complicada. Si ofrecemos una respuesta de una hora y nadie cubre el fin de semana, el problema está en el servicio que hemos prometido.[^guardia]

[^guardia]: Dos lecturas que ayudan a diseñar la rotación y el mando son [Being On-Call](https://sre.google/sre-book/being-on-call/) y [Managing Incidents](https://sre.google/sre-book/managing-incidents/), del libro de SRE de Google.

## Dónde utilizaría IA en mi propio equipo

Probaría primero a reunir el aviso del fabricante, el inventario, las versiones activas y los cambios recientes. El asistente debería poder señalar la fuente de cada afirmación y decir «no lo sé». Compararía su orden de prioridad con una regla sencilla que ponga delante los servicios afectados, accesibles y con explotación conocida. Revisaría también una muestra del final de la cola: si solo miro lo que el modelo elige enseñarme, nunca sabré qué se está dejando atrás.

El límite lo pondría en los permisos. Los nombres de archivos, las descripciones de incidencias y el correo que lee pueden venir de fuera. [Un agente puede confundir texto con instrucciones](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html). Por eso el proceso que resume registros no necesita poder borrarlos. Una retención automática de un lote concreto puede depender de una regla comprobable del servicio. Cambiar una identidad compartida por doscientas aplicaciones merece una aprobación independiente.

En [el segundo ejercicio](../../papers/defensa-cloud-ia.csv) reduzco de 45 a 5 segundos la decisión sin cambiar ningún otro tramo. De cinco casos completos solo cambia el resultado de uno; en un sexto no hay confirmación. A veces el dato llega tarde. Otras, la acción ya surtió efecto pero aún no podemos demostrarlo. Esos cuarenta segundos son inventados: sirven para averiguar si merece la pena discutir sobre la velocidad del modelo.

## Por dónde empezaría

**Primer mes:** seguir una operación crítica de principio a fin, hasta la plantilla que la vuelve a crear. Identificar dueño y suplente, verificar una lectura en los registros y medir cuánto trabajo llega y cuánto sale.

**Segundo mes:** ensayar el viernes a las cinco. No hay parche, el proveedor tarda en responder y el despliegue piloto rompe una operación legítima. Anotar en qué momento nos quedamos esperando y quién podía desbloquearlo.

**Tercer mes:** repetir con otra persona al mando. Hacer que la plataforma escale y que entre la reserva. Comprobar qué quedó resuelto sin llamar al experto y qué volvió a aparecer.

Si solo pudiera llevarme una pregunta a la próxima reunión de sistemas, sería esta: cuando decimos que ya está corregido, ¿estamos hablando también de la máquina que va a arrancar esta noche?
