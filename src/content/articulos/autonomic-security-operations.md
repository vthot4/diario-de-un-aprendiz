---
titulo: "Autonomic Security Operations: que crezcan las alertas y no el equipo"
resumen: Google propone llevar un equipo de seguridad como lleva la fiabilidad de sus sistemas, con ingeniería, objetivos medibles y un tope al trabajo repetitivo. Qué dice el método, cómo se aplica, qué ha cambiado con los agentes de IA y por dónde empezaría un equipo normal.
fecha: 2026-12-24
categoria: informatica
etiquetas: [seguridad, cloud, Google Cloud, SRE, SOC, detección de amenazas, automatización, operaciones]
---

Un equipo de seguridad recibe 100 alertas al día y tarda un cuarto de hora en cada una. El año que viene serán 200. Si la forma de trabajar no cambia, la única respuesta es contratar.

<figure class="diagrama ancho">
<svg viewBox="0 0 760 272" role="img" aria-labelledby="aso-escala-t"><title id="aso-escala-t">Personas necesarias para el triaje según crecen las alertas</title><defs><marker id="aso-escala-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="aso-escala-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><path d="M170.0 26V226" class="rejilla"/><text x="170" y="18" class="t-medio t-tenue">0</text><path d="M307.1 26V226" class="rejilla"/><text x="307.143" y="18" class="t-medio t-tenue">20 personas</text><path d="M444.3 26V226" class="rejilla"/><text x="444.286" y="18" class="t-medio t-tenue">40 personas</text><path d="M581.4 26V226" class="rejilla"/><text x="581.429" y="18" class="t-medio t-tenue">60 personas</text><text x="160" y="47" class="t-titulo t-fin">Hoy</text><text x="160" y="63" class="t-tenue t-fin">100 alertas/día</text><rect x="170" y="34" width="53.6" height="15" class="barra"/><text x="229.571" y="45.5">8</text><rect x="170" y="52" width="53.6" height="15" class="relleno-acento"/><text x="229.571" y="63.5" class="t-acento">8</text><text x="160" y="96" class="t-titulo t-fin">Año 1</text><text x="160" y="112" class="t-tenue t-fin">200 alertas/día</text><rect x="170" y="83" width="107.1" height="15" class="barra"/><text x="283.143" y="94.5">16</text><rect x="170" y="101" width="53.6" height="15" class="relleno-acento"/><text x="229.571" y="112.5" class="t-acento">8 · 50 % sin pasar por nadie</text><text x="160" y="145" class="t-titulo t-fin">Año 2</text><text x="160" y="161" class="t-tenue t-fin">400 alertas/día</text><rect x="170" y="132" width="214.3" height="15" class="barra"/><text x="390.286" y="143.5">32</text><rect x="170" y="150" width="53.6" height="15" class="relleno-acento"/><text x="229.571" y="161.5" class="t-acento">8 · 75 % sin pasar por nadie</text><text x="160" y="194" class="t-titulo t-fin">Año 3</text><text x="160" y="210" class="t-tenue t-fin">800 alertas/día</text><rect x="170" y="181" width="428.6" height="15" class="barra"/><text x="604.571" y="192.5">63</text><rect x="170" y="199" width="53.6" height="15" class="relleno-acento"/><text x="229.571" y="210.5" class="t-acento">8 · 87,5 % sin pasar por nadie</text><rect x="170" y="246" width="14.0" height="12" class="barra"/><text x="190" y="256">Todo a mano</text><rect x="330" y="246" width="14.0" height="12" class="relleno-acento"/><text x="350" y="256">Cada año, la mitad de trabajo manual por alerta</text></svg>
<figcaption>Cuenta mía con datos inventados: 15 minutos por alerta y el 40 % de una jornada de ocho horas dedicado al triaje. No incluye el trabajo de construir y mantener la automatización.</figcaption>
</figure>

Lo interesante está en las barras rojas. Si las alertas se duplican cada año, automatizar la mitad del trabajo no te adelanta: **te deja donde estabas**. Al año siguiente hay que volver a hacerlo. La automatización no puede ser un proyecto con fecha de fin.

De eso trata **Autonomic Security Operations (ASO)**, el método de Google para operaciones de seguridad y lo que más me ha interesado de su especialización [Security & Compliance on Google Cloud](https://www.coursera.org/specializations/security-and-compliance-on-google-cloud). Si solo vas a leer una cosa:

- **ASO lleva las ideas de SRE al equipo que detecta y responde a ataques.** Tope al trabajo repetitivo, objetivos medibles y personas que construyen lo que luego operan.
- **CD/CR es la forma de aplicarlo:** un bucle de visibilidad, analítica, respuesta y retroalimentación.
- **La retroalimentación es la parte difícil.** También es la que ningún producto trae hecha.
- **La IA acelera el bucle, pero no lo crea.** Si nadie sabe de quién es un servidor, un agente tampoco.

Material para descargar:

- [Documento IEEE en español](../../papers/autonomic-security-operations.pdf) · [Full IEEE paper in English](../../papers/autonomic-security-operations-en.pdf): añade un modelo de capacidad, el coste de mantener la automatización y el efecto de los cupos de los agentes.

Escribo a partir de mis apuntes del curso, contrastados con las publicaciones originales de Google. Los esquemas son míos. El documento es un borrador sin revisión por pares.

## El curso, en un esquema

Son siete cursos. Los dos primeros explican cómo trabajar y los otros cinco, con qué herramientas de Google.

<figure class="diagrama ancho">
<svg viewBox="0 0 760 268" role="img" aria-labelledby="aso-mapa-t"><title id="aso-mapa-t">De dónde salen las metodologías del curso y con qué se aplican</title><defs><marker id="aso-mapa-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="aso-mapa-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><text x="85" y="20" class="t-seccion t-medio">De dónde viene</text><text x="285" y="20" class="t-seccion t-medio">Cómo pensar</text><text x="485" y="20" class="t-seccion t-medio">Cómo trabajar</text><text x="677" y="20" class="t-seccion t-medio">Con qué</text><rect x="10" y="36" width="150" height="52" rx="6" class="caja-fondo"/><text x="85" y="59" class="t-titulo t-medio">DevOps</text><text x="85" y="74" class="t-tenue t-medio">CI/CD, sin silos</text><rect x="10" y="106" width="150" height="52" rx="6" class="caja-fondo"/><text x="85" y="129" class="t-titulo t-medio">SRE</text><text x="85" y="144" class="t-tenue t-medio">toil, SLO, 50 %</text><rect x="10" y="204" width="150" height="52" rx="6" class="caja-fondo"/><text x="85" y="227" class="t-titulo t-medio">Software seguro</text><text x="85" y="242" class="t-tenue t-medio">revisión, suministro</text><rect x="205" y="36" width="160" height="122" rx="6" class="caja-acento"/><text x="285" y="79" class="t-titulo t-medio">ASO</text><text x="285" y="94" class="t-tenue t-medio">cuatro pilares</text><text x="285" y="109" class="t-tenue t-medio">siete principios</text><text x="285" y="124" class="t-tenue t-medio">curso 2</text><rect x="410" y="36" width="150" height="122" rx="6" class="caja-acento"/><text x="485" y="79" class="t-titulo t-medio">CD/CR</text><text x="485" y="94" class="t-tenue t-medio">detección y respuesta</text><text x="485" y="109" class="t-tenue t-medio">en bucle</text><text x="485" y="124" class="t-tenue t-medio">curso 2</text><rect x="205" y="204" width="160" height="52" rx="6" class="caja"/><text x="285" y="227" class="t-titulo t-medio">SAIF</text><text x="285" y="242" class="t-tenue t-medio">IA segura · curso 1</text><rect x="605" y="34" width="145" height="46" rx="6" class="caja"/><text x="677.5" y="54" class="t-titulo t-medio">SecOps SIEM</text><text x="677.5" y="69" class="t-tenue t-medio">cursos 5 y 6</text><rect x="605" y="92" width="145" height="46" rx="6" class="caja"/><text x="677.5" y="112" class="t-titulo t-medio">SecOps SOAR</text><text x="677.5" y="127" class="t-tenue t-medio">cursos 5 y 7</text><rect x="605" y="150" width="145" height="46" rx="6" class="caja"/><text x="677.5" y="170" class="t-titulo t-medio">SCC</text><text x="677.5" y="185" class="t-tenue t-medio">cursos 3 y 4</text><path d="M160 62H203" class="linea" marker-end="url(#aso-mapa-n)"/><path d="M160 132H203" class="linea" marker-end="url(#aso-mapa-n)"/><path d="M160 230H203" class="linea" marker-end="url(#aso-mapa-n)"/><path d="M365 97H408" class="linea-acento" marker-end="url(#aso-mapa-a)"/><path d="M560 57H603" class="linea" marker-end="url(#aso-mapa-n)"/><path d="M560 115H603" class="linea" marker-end="url(#aso-mapa-n)"/><path d="M560 140C585 140 580 173 603 173" class="linea" marker-end="url(#aso-mapa-n)"/><path d="M365 230H485V160" class="linea" marker-end="url(#aso-mapa-n)"/><text x="497" y="222">la IA también</text><text x="497" y="237">se vigila</text></svg>
<figcaption>En rojo, el núcleo del curso 2. SIEM es donde se guardan los registros y se detecta; SOAR, donde se gestionan los casos y se automatiza la respuesta.</figcaption>
</figure>

**SAIF**, el [Secure AI Framework](https://saif.google/), ocupa el primer curso. Propone cuatro pasos para adoptar IA: entender el uso, reunir al equipo adecuado, explicar a todos lo básico y aplicar seis elementos de seguridad. Uno de esos elementos conecta con el resto: lo que entra y sale de un modelo también se vigila, y un incidente de IA necesita su propio plan de respuesta.

De **Security Command Center** hablé en [otra entrada](../security-command-center/). Conviene leerla antes de fiarse de cualquier curso, porque el producto ha cambiado mucho este año.

El resto de este artículo va sobre ASO.

## Qué es ASO

Lo presentaron Iman Ghanizada y Anton Chuvakin en 2021, en un [documento de 29 páginas](https://services.google.com/fh/files/misc/googlecloud_autonomicsecurityoperations_soc10x.pdf). Lo definen como una combinación de filosofías, prácticas y herramientas para resistir ataques con una gestión de amenazas adaptable, ágil y muy automatizada.

*Autonomic* no significa «sin personas». Los propios autores [lo aclaran](https://cloud.google.com/blog/products/identity-security/security-automation-lessons-from-site-reliability-engineering-for-security-operations-center): un centro de operaciones de seguridad (SOC) sin intervención humana no es posible hoy. El objetivo es que la capacidad de defensa crezca más deprisa que las amenazas y los sistemas que hay que cubrir. Yo lo entiendo como el pulso: se regula solo y te deja la cabeza libre para otra cosa.

### La pieza que viene de SRE

En Google llaman [*toil*](https://sre.google/sre-book/eliminating-toil/) al trabajo manual, repetitivo y automatizable que no deja nada duradero y crece al mismo ritmo que el servicio. Hay una prueba rápida: si al terminar la tarea todo sigue igual que antes, probablemente era *toil*.

Cerrar por décima vez el mismo falso positivo lo es. Corregir la regla que lo genera no.

SRE limita el trabajo operativo al 50 % del tiempo, y [ASO aplica la misma idea](https://cloud.google.com/blog/products/identity-security/achieving-autonomic-security-operations-reducing-toil) a seguridad. El curso afina el reparto: **40 % ingeniería, 40 % operación y 20 % aprendizaje**. Lo presenta como aspiración. Para mí, lo valioso es que obliga a mirar la agenda: si la ingeniería se hace cuando sobra un rato, no se hace.

### Cuatro pilares

| Pilar | De | A |
|---|---|---|
| Personas | Analistas de nivel 1, 2 y 3 | Equipos por habilidades. Quien escribe la regla atiende lo que salta |
| Proceso | Triaje manual, alerta por alerta | Detecciones y respuestas como código, probadas y medidas |
| Tecnología | Muchas consolas con huecos entre ellas | Datos normalizados y menos piezas |
| Influencia | El SOC recibe lo que otros dejan abierto | El SOC cambia el diseño, los permisos y los parches |

El documento habla de mejorar diez veces (10X) en cada uno. Es una ambición, no un resultado medido, y no se consigue con diez veces más gente.

**Influencia es el pilar que más se olvida y el que más alertas quita.** El curso pone un ejemplo muy claro. Saltan avisos porque hay empleados que copian documentos confidenciales a memorias USB. Puedes afinar la regla para acertar más. O puedes acordar con IT que se restrinjan las memorias USB, y desaparece la familia entera de alertas.

Ante cada alerta frecuente haría esa pregunta: *¿quién puede hacer que esto deje de ocurrir?*

### Lo que pide y lo que no

Los siete principios son reducir el *toil*, aceptar el cambio, mejorar de forma continua, romper silos, usar objetivos de nivel de servicio, evitar héroes y buscar la sencillez.

Me quedo con el de los héroes. Si solo una persona sabe cómo se responde a cierto incidente, no tienes una experta: tienes un punto único de fallo que coge vacaciones.

También hay tres cosas que ASO **no** debería provocar: contratar solo a los mejores, imponer una cultura en la que solo cuenten los ingenieros y añadir más herramientas.

## CD/CR: el método

Los equipos de desarrollo tienen CI/CD. Google propone un equivalente para seguridad: **detección continua, respuesta continua**.

<figure class="diagrama ancho">
<svg viewBox="0 0 760 344" role="img" aria-labelledby="aso-bucle-t"><title id="aso-bucle-t">El bucle de detección y respuesta continuas</title><defs><marker id="aso-bucle-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="aso-bucle-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><rect x="10" y="14" width="195" height="84" rx="6" class="caja"/><text x="107.5" y="38" class="t-titulo t-medio">1 · Visibilidad</text><text x="107.5" y="53" class="t-tenue t-medio">qué hay que proteger</text><text x="107.5" y="68" class="t-tenue t-medio">qué registros hacen falta</text><text x="107.5" y="83" class="t-tenue t-medio">¿siguen llegando?</text><rect x="10" y="222" width="195" height="84" rx="6" class="caja"/><text x="107.5" y="246" class="t-titulo t-medio">2 · Analítica</text><text x="107.5" y="261" class="t-tenue t-medio">reglas y modelos</text><text x="107.5" y="276" class="t-tenue t-medio">caza de amenazas</text><text x="107.5" y="291" class="t-tenue t-medio">prioridad</text><rect x="555" y="14" width="195" height="84" rx="6" class="caja"/><text x="652.5" y="38" class="t-titulo t-medio">3 · Respuesta</text><text x="652.5" y="53" class="t-tenue t-medio">triaje y casos</text><text x="652.5" y="68" class="t-tenue t-medio">playbooks</text><text x="652.5" y="83" class="t-tenue t-medio">contención</text><rect x="555" y="222" width="195" height="84" rx="6" class="caja-acento"/><text x="652.5" y="246" class="t-titulo t-medio">4 · Retroalimentación</text><text x="652.5" y="261" class="t-tenue t-medio">postmortem sin culpables</text><text x="652.5" y="276" class="t-tenue t-medio">ajustar o retirar reglas</text><text x="652.5" y="291" class="t-tenue t-medio">arreglar la causa</text><path d="M380.0 165.0C355.0 122.5 317.5 98.8 286.2 97.5" class="linea" marker-end="url(#aso-bucle-n)"/><path d="M286.2 97.5C255.0 96.2 230.0 117.5 230.0 165.0" class="linea"/><path d="M230.0 165.0C230.0 212.5 255.0 233.8 286.2 232.5" class="linea" marker-end="url(#aso-bucle-n)"/><path d="M286.2 232.5C317.5 231.2 355.0 207.5 380.0 165.0" class="linea"/><path d="M380.0 165.0C405.0 122.5 442.5 98.8 473.8 97.5" class="linea" marker-end="url(#aso-bucle-n)"/><path d="M473.8 97.5C505.0 96.2 530.0 117.5 530.0 165.0" class="linea"/><path d="M530.0 165.0C530.0 212.5 505.0 233.8 473.8 232.5" class="linea-acento" marker-end="url(#aso-bucle-a)"/><path d="M473.8 232.5C442.5 231.2 405.0 207.5 380.0 165.0" class="linea-acento"/><text x="290" y="86" class="t-titulo t-medio">1</text><text x="290" y="252" class="t-titulo t-medio">2</text><text x="470" y="86" class="t-titulo t-medio">3</text><text x="470" y="252" class="t-titulo t-medio t-acento">4</text><text x="295" y="162" class="t-seccion t-medio">Detección</text><text x="295" y="178" class="t-tenue t-medio">continua</text><text x="465" y="162" class="t-seccion t-medio">Respuesta</text><text x="465" y="178" class="t-tenue t-medio">continua</text><rect x="300" y="274" width="160" height="52" rx="6" class="caja-fondo"/><text x="380" y="297" class="t-titulo t-medio">Desarrollo e IT</text><text x="380" y="312" class="t-tenue t-medio">su propio CI/CD</text><path d="M555 290H462" class="linea-acento" marker-end="url(#aso-bucle-a)"/><text x="508" y="282" class="t-acento t-medio">causa raíz</text><path d="M300 316H217V56H207" class="linea" marker-end="url(#aso-bucle-n)"/><text x="258" y="332" class="t-medio">registros</text></svg>
<figcaption>En rojo, el tramo que cierra el bucle. Sin él hay una cadena de montaje: las alertas entran, se cierran y vuelven a entrar.</figcaption>
</figure>

| Función | Pregunta que contesta | Quién la lleva | En Google Cloud |
|---|---|---|---|
| Visibilidad | ¿Veríamos el ataque? | Ingeniería de registros | Ingesta de Google SecOps, hallazgos de SCC |
| Analítica | ¿Lo reconoceríamos? | Ingeniería de detección, analistas de amenazas | Reglas YARA-L y detecciones de Google |
| Respuesta | ¿Qué parte puede hacer una máquina? | Ingeniería de automatización, analistas | Casos y *playbooks* de SOAR |
| Retroalimentación | ¿Qué cambia para que no se repita? | Todos, con una persona sénior de enlace | Paneles. Lo demás son acuerdos, dueños y plazos |

Son funciones, no puestos. En un equipo de tres, cada persona hará varias. Lo que ASO pide es que ninguna se quede sin nadie.

### Una detección de principio a fin

Llega un correo con un documento adjunto. Alguien lo abre y Word lanza PowerShell. ¿Cómo se trabaja con este método?

<figure class="diagrama ancho">
<svg viewBox="0 0 760 262" role="img" aria-labelledby="aso-flujo-t"><title id="aso-flujo-t">Flujo de ingeniería y flujo de operación de una detección</title><defs><marker id="aso-flujo-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="aso-flujo-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><text x="10" y="20" class="t-seccion">Ingeniería: construir la detección</text><text x="10" y="252" class="t-seccion">Operación: usarla y aprender</text><rect x="10" y="34" width="130" height="66" rx="6" class="caja"/><text x="75" y="56.5" class="t-titulo t-medio">Amenaza</text><text x="75" y="71.5" class="t-tenue t-medio">¿nos afecta?</text><text x="75" y="86.5" class="t-tenue t-medio">¿se registra?</text><rect x="10" y="168" width="130" height="66" rx="6" class="caja-acento"/><text x="75" y="190.5" class="t-titulo t-medio">Prevención</text><text x="75" y="205.5" class="t-tenue t-medio">IT o desarrollo</text><text x="75" y="220.5" class="t-tenue t-medio">quita la causa</text><path d="M140 67H160.5" class="linea" marker-end="url(#aso-flujo-n)"/><path d="M162.5 201H142" class="linea-acento" marker-end="url(#aso-flujo-a)"/><rect x="162.5" y="34" width="130" height="66" rx="6" class="caja"/><text x="227.5" y="56.5" class="t-titulo t-medio">Regla</text><text x="227.5" y="71.5" class="t-tenue t-medio">en un repositorio</text><text x="227.5" y="86.5" class="t-tenue t-medio">con ID de ATT&amp;CK</text><rect x="162.5" y="168" width="130" height="66" rx="6" class="caja-acento"/><text x="227.5" y="190.5" class="t-titulo t-medio">Postmortem</text><text x="227.5" y="205.5" class="t-tenue t-medio">sin culpables</text><text x="227.5" y="220.5" class="t-tenue t-medio">con dueño y plazo</text><path d="M292.5 67H313" class="linea" marker-end="url(#aso-flujo-n)"/><path d="M315 201H294.5" class="linea" marker-end="url(#aso-flujo-n)"/><rect x="315" y="34" width="130" height="66" rx="6" class="caja"/><text x="380" y="56.5" class="t-titulo t-medio">Prueba</text><text x="380" y="71.5" class="t-tenue t-medio">revisión de otro</text><text x="380" y="86.5" class="t-tenue t-medio">y datos históricos</text><rect x="315" y="168" width="130" height="66" rx="6" class="caja"/><text x="380" y="190.5" class="t-titulo t-medio">Respuesta</text><text x="380" y="205.5" class="t-tenue t-medio">contener</text><text x="380" y="220.5" class="t-tenue t-medio">y recuperar</text><path d="M445 67H465.5" class="linea" marker-end="url(#aso-flujo-n)"/><path d="M467.5 201H447" class="linea" marker-end="url(#aso-flujo-n)"/><rect x="467.5" y="34" width="130" height="66" rx="6" class="caja"/><text x="532.5" y="56.5" class="t-titulo t-medio">Playbook</text><text x="532.5" y="71.5" class="t-tenue t-medio">enriquecer primero</text><text x="532.5" y="86.5" class="t-tenue t-medio">contener después</text><rect x="467.5" y="168" width="130" height="66" rx="6" class="caja"/><text x="532.5" y="190.5" class="t-titulo t-medio">Investigación</text><text x="532.5" y="205.5" class="t-tenue t-medio">alcance</text><text x="532.5" y="220.5" class="t-tenue t-medio">y veredicto</text><path d="M597.5 67H618" class="linea" marker-end="url(#aso-flujo-n)"/><path d="M620 201H599.5" class="linea" marker-end="url(#aso-flujo-n)"/><rect x="620" y="34" width="130" height="66" rx="6" class="caja"/><text x="685" y="56.5" class="t-titulo t-medio">Producción</text><text x="685" y="71.5" class="t-tenue t-medio">despliegue por CI</text><text x="685" y="86.5" class="t-tenue t-medio">se puede revertir</text><rect x="620" y="168" width="130" height="66" rx="6" class="caja"/><text x="685" y="190.5" class="t-titulo t-medio">Alerta</text><text x="685" y="205.5" class="t-tenue t-medio">llega al caso</text><text x="685" y="220.5" class="t-tenue t-medio">con contexto</text><path d="M685 100V166" class="linea" marker-end="url(#aso-flujo-n)"/><path d="M227.5 168V102" class="linea-acento" marker-end="url(#aso-flujo-a)"/><text x="235.5" y="138" class="t-acento">nueva regla o ajuste</text></svg>
<figcaption>La fila de arriba se recorre de izquierda a derecha y la de abajo, al revés. El postmortem tiene dos salidas: mejorar la detección o hacer que deje de ser necesaria.</figcaption>
</figure>

La regla es un fichero más del repositorio. En YARA-L, el lenguaje de Google SecOps, quedaría así:

```text
rule office_app_spawns_powershell {
  meta:
    description = "Una aplicación de Office lanza PowerShell"
    mitre_attack_tactic = "Execution"
    mitre_attack_technique = "T1204.002"
    severity = "High"

  events:
    $e.metadata.event_type = "PROCESS_LAUNCH"
    re.regex($e.principal.process.file.full_path, `(?i)(winword|excel|powerpnt|outlook)\.exe$`)
    re.regex($e.target.process.file.full_path, `(?i)powershell\.exe$`)

  condition:
    $e
}
```

Es un ejemplo: no la he ejecutado en una instancia real. Antes de activarla, la probaría contra datos históricos. Si en la empresa hay una macro legítima que hace justo esto, mejor descubrirlo ahí que a las tres de la mañana.

Tener las detecciones como código da cuatro cosas que una consola no suele dar: alguien distinto revisa el cambio, hay pruebas, se sabe quién tocó qué y se puede volver atrás.

En el *playbook* seguiría siempre el mismo orden. **Primero enriquecer**: quién es el usuario, qué hace esa máquina, si el fichero es conocido. **Luego decidir. Y al final contener**, con aprobación humana hasta que se haya ganado la confianza. Google recomienda una [lista explícita de lo que se puede bloquear automáticamente](https://cloud.google.com/blog/products/identity-security/security-automation-lessons-from-site-reliability-engineering-for-security-operations-center). Que algo parezca malicioso no significa que apagarlo sea seguro.

Y la segunda salida del postmortem: ¿necesita alguien macros en documentos que llegan de Internet? Si la respuesta es no, IT puede bloquearlas y esta regla apenas volverá a saltar.

## Cómo saber si funciona

ASO toma de SRE otra pareja: el **SLI**, lo que mides, y el **SLO**, el valor que quieres alcanzar.

El ejemplo del curso es la proporción de casos de uso prioritarios que tienen *playbook*, con un objetivo del 90 %. Si hay 20 casos, 18 deben tenerlo. Estos son otros que propondría yo:

| Función | SLO de ejemplo |
|---|---|
| Visibilidad | El 99,5 % de las fuentes críticas entrega datos con menos de 15 minutos de retraso |
| Analítica | Una detección prioritaria llega a producción en 5 días laborables |
| Respuesta | El 95 % de las alertas críticas se atiende en 15 minutos |
| Retroalimentación | Las acciones de un incidente crítico se cierran en 30 días |

Si un objetivo se incumple una y otra vez, el siguiente ciclo se dedica a arreglarlo en vez de a proyectos nuevos. Ahí es donde un SLO deja de ser un gráfico.

Del [artículo de Google sobre métricas](https://cloud.google.com/blog/products/identity-security/mind-your-metrics-to-achieve-better-autonomic-security-operations) me apunto tres consejos:

- **No premies la velocidad por sí sola.** Un equipo obsesionado con cerrar pronto acaba viendo menos.
- **Mira el percentil 95, no solo la media.** La alerta que tardó seis horas puede ser la que importaba.
- **Entre tres y diez métricas.** No han visto equipos a los que les vaya bien con más.

## Primero mejora y luego empeora

El curso usa la curva en J de la [investigación DORA](https://dora.dev/research/2018/dora-report/) para avisar de algo que conviene contar a la dirección **antes** de empezar.

<figure class="diagrama ancho">
<svg viewBox="0 0 760 292" role="img" aria-labelledby="aso-curva-t"><title id="aso-curva-t">La curva en J de una transformación</title><defs><marker id="aso-curva-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="aso-curva-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><path d="M50 20V262H740" class="linea"/><path d="M50 150H740" class="rejilla"/><text x="734" y="144" class="t-tenue t-fin">punto de partida</text><text x="734" y="280" class="t-tenue t-fin">tiempo</text><text x="58" y="28" class="t-tenue">rendimiento</text><path d="M60 150C100 150 120 96 180 96C250 96 270 214 350 214C450 214 470 120 560 86C620 65 670 57 725 54" class="linea-acento"/><circle cx="180" cy="96" r="5" class="relleno-acento"/><text x="180" y="64" class="t-titulo t-medio">Primeras mejoras</text><text x="180" y="79" class="t-tenue t-medio">enriquecer una alerta</text><circle cx="350" cy="214" r="5" class="relleno-acento"/><text x="350" y="234" class="t-titulo t-medio">El bache</text><text x="350" y="249" class="t-tenue t-medio">playbooks sin pruebas, más controles manuales</text><circle cx="560" cy="86" r="5" class="relleno-acento"/><text x="574" y="104" class="t-titulo">Salida</text><text x="574" y="119" class="t-tenue">pruebas y mantenimiento</text><circle cx="725" cy="54" r="5" class="relleno-acento"/><text x="725" y="24" class="t-titulo t-fin">Mejora continua</text><text x="725" y="39" class="t-tenue t-fin">cada arreglo se acumula</text></svg>
<figcaption>Dibujo cualitativo, sin escala, adaptado a un equipo que empieza a automatizar su respuesta.</figcaption>
</figure>

Los primeros *playbooks* se notan enseguida. Con treinta, cambia la API de una herramienta, fallan cuatro y nadie se entera. Para evitarlo se añaden revisiones a mano y durante un tiempo todo va más lento que al principio.

Es el peor momento para abandonar y el más probable. Se sale probando y vigilando la automatización como cualquier otro software.

## Qué cambia con los agentes de IA

ASO es de 2021 y el curso apenas trata los agentes. Google habla ahora de [*agentic SOC*](https://cloud.google.com/security/resources/agentic-soc): agentes que investigan una alerta, reúnen pruebas y proponen un veredicto.

¿Deja eso viejo a ASO? Lo mejor que he leído es del propio Chuvakin. En [septiembre](https://chuvakin.blogspot.com/2026/09/can-ai-let-you-jump-soc-maturity-levels.html) separaba dos cosas:

- **Lo que cuesta tiempo se puede saltar.** Redactar *playbooks*, escribir *parsers*, montar paneles o crear un primer juego de reglas.
- **Lo que cuesta aprender, no.** Saber qué hay en tu entorno y de quién es, fiarte de tus datos, tener procesos definidos y un bucle que funcione.

Su advertencia es que saltarse etapas antes fallaba a la vista de todos. Ahora los informes quedan bien escritos, los tiempos mejoran y nadie nota que el agente se inventó el contexto.

En [agosto](https://chuvakin.blogspot.com/2026/08/stop-building-2003-soc-with-ai-triage.html) iba más lejos: si una máquina puede investigar a fondo cada alerta, el triaje sobra como tarea y pasa a ser una **política** que decide qué se mira y con cuánta profundidad.

Se ve bien en la documentación del [agente de triaje de Google SecOps](https://docs.cloud.google.com/chronicle/docs/secops/triage-investigation-agent). El despliegue estándar admite 100 investigaciones automáticas por hora. No hay cola: **al llegar al cupo, las alertas que entran en esa hora se saltan**. Alguien tiene que haber decidido antes cuáles van primero. Por defecto, investiga todas las de los tipos de registro admitidos.

Así que creo que la IA hace más necesario el método. Automatizar un proceso malo siempre ha producido un proceso malo más rápido.

## Lo que hay que leer con cuidado

**Google no es tu empresa.** Cuenta que [cerca del 97 % de sus eventos](https://cloud.google.com/transform/how-google-does-it-modernizing-threat-detection) sale de búsquedas automáticas. Eso no quiere decir que el 97 % se resuelva solo: después se presentan a una persona, con contexto y una puntuación de riesgo. Y exige que todos sus ingenieros de seguridad sepan programar.

**Es un método con producto detrás.** ASO nació ligado a Chronicle, hoy Google SecOps. Las ideas sirven con cualquier SIEM, y el documento original aconseja no tirar el que tienes sin haber resuelto antes sus casos de uso.

**Cuesta mucho llegar.** En 2025, el mismo Chuvakin [reconocía](https://medium.com/anton-on-security/the-return-of-the-baby-aso-why-socs-still-suck-07e66f2ee023) que este modelo sigue siendo inalcanzable para muchos y que los cambios a medias suelen fracasar. También que comprar herramientas modernas no cambia nada si las personas y los procesos siguen igual.

**El cuestionario del curso tiene sucesor.** El curso recomienda la ASO Discovery Tool. Desde agosto de 2025, Google ofrece una [evaluación de madurez de SecOps](https://securityassessments.withgoogle.com/secops/) gratuita. Como toda autoevaluación de un fabricante, la usaría para ordenar la conversación, no como nota.

## Por dónde empezaría

Para un equipo pequeño, en tres meses:

1. **Medir dos semanas.** Cada persona apunta las tareas repetitivas y cuánto tardan. Se ordenan por tiempo total. Esa es la cola de automatización, y también el argumento para pedir recursos.
2. **Comprobar que los registros llegan.** Una alerta cuando una fuente crítica se queda en silencio. Sin esto, lo demás se construye sobre huecos.
3. **Llevar las reglas a un repositorio.** Con revisión de otra persona y despliegue automático, aunque al principio sean diez.
4. **Automatizar el enriquecimiento de la alerta más frecuente.** Solo el contexto. La contención puede esperar.
5. **Reunirse media hora a la semana.** Un incidente, qué lo habría evitado, un dueño fuera de seguridad si hace falta y una fecha.
6. **Reservar el tiempo de ingeniería en el calendario.** Si el 40 % es imposible, un día a la semana. Pero fijo.

Si tuviera que elegir uno, sería el quinto. No necesita presupuesto y es el que cierra el bucle.

Dentro de un año no preguntaría cuántas alertas se han cerrado. Preguntaría cuántas **han dejado de existir**, y quién las quitó.
