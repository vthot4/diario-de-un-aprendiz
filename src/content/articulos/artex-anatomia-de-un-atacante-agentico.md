---
titulo: "ARTEX: anatomía de un atacante que piensa con LLMs"
resumen: Cómo funciona por dentro el primer framework ofensivo multiagente usado en masa, qué huella deja en los logs y por qué la defensa que de verdad dura es la de siempre.
fecha: 2026-11-22
categoria: informatica
etiquetas: [seguridad, IA agéntica, cloud, detección, LLM]
---

Llevo unas semanas escribiendo un paper sobre **ARTEX**, un framework de pentesting autónomo que se
ha convertido en la herramienta de moda de media docena de grupos de espionaje y de cibercrimen. El
paper está en inglés, en formato IEEE y tiene más tablas de las que una persona sana debería leer
de un tirón. Esta entrada es la otra versión: la que le contaría a alguien con un café delante.
Explica qué es, cómo está hecho por dentro, por qué se le reconoce en los logs y qué se puede hacer
contra él.

La idea que lo resume todo es incómoda y tranquilizadora a la vez: **ARTEX no inventa ninguna técnica
nueva**. Usa credenciales filtradas, servicios mal configurados e identidades con más permisos de
los que necesitan. Lo de siempre. Lo nuevo es el reloj. Donde un equipo humano tardaba días, un
enjambre de agentes tarda horas, y a veces minutos, por entre 145 y 1.500 dólares en llamadas
a modelos por campaña.

Todo lo que sigue sale de fuentes públicas: el aviso FLASH del FBI, los informes de Google Threat
Intelligence Group (GTIG) y Mandiant, SentinelOne, ThreatBook, Strand Intelligence y CrowdStrike, y
una revisión estática del código del fork público[^fuentes]. No he ejecutado la herramienta contra
nadie, y en esta entrada no hay recetas de ataque: hay arquitectura, comportamiento y defensa.

**El paper completo** está aquí: [*ARTEX: Anatomy and Defensive Analysis of an LLM-Driven Multi-Agent
Offensive Framework*](../../papers/artex.pdf) (PDF, 33 páginas, en inglés). Es un *preprint* v0.1 del
22 de noviembre de 2026: algunas referencias todavía son cobertura de prensa pendiente de sustituir por
los informes originales, y los experimentos de laboratorio están por hacer. Lo iré actualizando.

## De asistente a operador

Para entender por qué ARTEX importa conviene ver de dónde viene. GTIG describe la evolución del uso
ofensivo de los LLMs como una escalera de siete peldaños:

| Peldaño | Qué pasa | Cuándo (según GTIG) |
|:--:|---|---|
| 1 | Uso por prompts: ayuda con código, borradores de phishing | Finales de 2025 – principios de 2026 |
| 2 | Un LLM dentro del malware, consultado en ejecución | Principios de 2026 |
| 3 | Automatización de tareas sueltas, con una persona al mando | Hasta septiembre de 2026 |
| 4 | Frameworks autónomos en desarrollo | Mediados de 2026 |
| 5 | **Varias fases de una intrusión real ejecutadas por LLMs** | **Ahora** |
| 6 | Ataques multiagente poco sofisticados, casi sin humanos | En 1–3 meses |
| 7 | Ataques sofisticados y autónomos con modelos propios | En 3–6 meses |

ARTEX es el ejemplo de manual del quinto peldaño. Y la diferencia con las herramientas clásicas de
mando y control (Cobalt Strike, Metasploit, Sliver) no es de grado sino de naturaleza. Aquellas le
dan al operador piezas: un *beacon*, un módulo, un pivote. Cada decisión sigue siendo humana. ARTEX
añade encima una capa de planificación que encadena esas piezas, interpreta lo que devuelven y se
recupera sola de los errores. El operador deja de ser quien ejecuta y pasa a ser quien **fija el
objetivo y revisa**. Ese cambio explica a la vez la velocidad y los errores tan característicos que
veremos más abajo.

## Una historia corta: de GitHub al FBI en cuatro meses

El usuario de GitHub *Autumn-27* publicó ARTEX en julio de 2026, presentado como herramienta para
pruebas autorizadas. El código original estaba en chino. El 8 de octubre, tras las primeras
denuncias de abuso, el autor retiró el repositorio. Demasiado tarde: para entonces ya existía un
ecosistema que nadie controla.

- **BaaRai/ARTEX**, una traducción al inglés bajo licencia AGPL-3.0, con unas 170 bifurcaciones.
- **ScopeWeaver**, un fork mantenido.
- **ARTEX PRO**, una versión comercial.
- Varias **imágenes de Docker con puerta trasera**. Es decir, hay operadores que creen estar
  atacando y en realidad están siendo atacados por quien les preparó la imagen.

El 13 de noviembre el FBI publicó un aviso FLASH. Para entonces, los escaneos de internet encontraban
entre unos 800 y 1.600 paneles de ARTEX expuestos, según cómo se cuente[^dedup]. Check Point encontró
además diez instancias mal configuradas que dejaban ver la base de datos completa: prompts de los
operadores, modelos elegidos y **400.791 mensajes de agentes**. Es lo más parecido a una fuente
primaria sobre cómo trabajan sus operadores que tenemos.

## Anatomía

ARTEX es, por fuera, sorprendentemente aburrido: **un único binario en Go** con una consola web
embebida, una base de datos PostgreSQL y una colección de herramientas ofensivas de toda la vida
(nmap, curl, un Chromium sin interfaz). No trae ningún modelo propio. Todo el razonamiento se
delega en modelos externos o autoalojados.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 392" role="img" aria-labelledby="d-arq-t"><title id="d-arq-t">Arquitectura lógica de ARTEX</title><defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="faa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><rect x="200" y="12" width="500" height="372" rx="10" class="caja-fondo"/><text x="216" y="34" class="t-seccion">Host ARTEX · monolito en Go + PostgreSQL</text><rect x="20" y="45" width="150" height="54" rx="6" class="caja"/><text x="95" y="69" class="t-titulo t-medio">Operador</text><text x="95" y="85" class="t-tenue t-medio">objetivo y alcance</text><rect x="220" y="48" width="460" height="50" rx="6" class="caja"/><text x="450" y="70" class="t-titulo t-medio">Consola web (Next.js embebido)</text><text x="450" y="86" class="t-tenue t-medio">tareas, activos, hallazgos, grafo de exploración</text><rect x="220" y="115" width="460" height="152" rx="8" class="caja"/><text x="236" y="135" class="t-seccion">Capa de agentes · SDK norma</text><rect x="236" y="148" width="136" height="74" rx="6" class="caja"/><text x="304" y="175" class="t-titulo t-medio">Agente principal</text><text x="304" y="191" class="t-tenue t-medio">convierte el</text><text x="304" y="205" class="t-tenue t-medio">objetivo en metas</text><rect x="382" y="148" width="136" height="74" rx="6" class="caja-acento"/><text x="450" y="175" class="t-titulo t-acento t-medio">Planificador</text><text x="450" y="191" class="t-tenue t-medio">descompone</text><text x="450" y="205" class="t-tenue t-medio">y replanifica</text><rect x="528" y="148" width="136" height="74" rx="6" class="caja"/><text x="596" y="175" class="t-titulo t-medio">Workers</text><text x="596" y="191" class="t-tenue t-medio">ejecutan</text><text x="596" y="205" class="t-tenue t-medio">herramientas</text><text x="450" y="250" class="t-tenue t-medio">seis subagentes según FBI y GTIG; su encaje en estos roles no es público</text><rect x="220" y="300" width="220" height="70" rx="6" class="caja"/><text x="330" y="325" class="t-titulo t-medio">Estado de doble grafo</text><text x="330" y="341" class="t-tenue t-medio">grafo global de activos</text><text x="330" y="355" class="t-tenue t-medio">grafos de exploración por tarea</text><rect x="460" y="300" width="220" height="70" rx="6" class="caja"/><text x="570" y="325" class="t-titulo t-medio">Capa de herramientas</text><text x="570" y="341" class="t-tenue t-medio">nmap, curl, Chromium headless</text><text x="570" y="355" class="t-tenue t-medio">proxy MITM que lo graba todo</text><rect x="740" y="145" width="160" height="80" rx="6" class="caja"/><text x="820" y="168" class="t-titulo t-medio">Proveedores LLM</text><text x="820" y="184" class="t-tenue t-medio">DeepSeek, GLM, Grok,</text><text x="820" y="198" class="t-tenue t-medio">Claude, GPT, Kimi</text><text x="820" y="212" class="t-tenue t-medio">directos o vía relays</text><rect x="740" y="300" width="160" height="70" rx="6" class="caja"/><text x="820" y="325" class="t-titulo t-medio">Objetivos</text><text x="820" y="341" class="t-tenue t-medio">webs y APIs</text><text x="820" y="355" class="t-tenue t-medio">nube y Active Directory</text><rect x="20" y="300" width="150" height="70" rx="6" class="caja"/><text x="95" y="325" class="t-titulo t-medio">ScopeSentry</text><text x="95" y="341" class="t-tenue t-medio">descubrimiento</text><text x="95" y="355" class="t-tenue t-medio">de activos</text><path d="M170 72 H217" class="linea" marker-end="url(#fa)"/><path d="M450 98 V112" class="linea" marker-end="url(#fa)"/><path d="M683 185 H737" class="linea-acento" marker-start="url(#faa)" marker-end="url(#faa)"/><text x="710" y="175" class="t-acento t-medio">prompts</text><path d="M330 267 V297" class="linea" marker-start="url(#fa)" marker-end="url(#fa)"/><text x="338" y="287" class="t-tenue">lee / escribe estado</text><path d="M570 267 V297" class="linea" marker-end="url(#fa)"/><text x="578" y="287" class="t-tenue">llamadas</text><path d="M680 335 H737" class="linea" marker-end="url(#fa)"/><path d="M170 335 H217" class="linea" marker-end="url(#fa)"/><path d="M459 335 H443" class="linea" marker-end="url(#fa)"/></svg>
<figcaption>Arquitectura lógica de ARTEX, reconstruida en el paper a partir del FBI, SentinelOne, GTIG, ThreatBook y el fork público. Todo el razonamiento sale fuera, hacia los modelos; dentro solo hay estado y herramientas.</figcaption>
</figure>

Se puede leer por capas:

- **Plataforma.** El servicio en Go, la consola («ARTEX — Autonomous Penetration Testing Console»)
  y un mecanismo de autoactualización. En Linux, las shells que lanza cuelgan como hijas de
  `/app/artex`, lo que resulta ser una de las mejores pistas a nivel de host.
- **Agentes.** El SDK *norma* define cuatro tipos de rol: metas, planificador, worker y agente
  principal. El FBI y GTIG hablan de seis subagentes especializados, pero nadie ha publicado cómo
  encajan unos en otros.
- **Estado.** Dos grafos enlazados, que son la parte más interesante del diseño (lo vemos enseguida).
- **Herramientas y captura.** Todo el tráfico pasa por un proxy que lo graba, incluido el tráfico
  *autenticado*, para que los agentes puedan repetir y analizar peticiones. Los operadores pueden
  añadir *skills*: ficheros de instrucciones en texto plano que no requieren recompilar.
- **Modelos.** El fork público admite Anthropic, OpenAI y Ollama. En la práctica, los operadores han
  usado sobre todo DeepSeek, y también GLM, Grok y Kimi, a menudo a través de revendedores de API.

### Una pizarra compartida

Lo primero que me sorprendió al leer el código es que ARTEX **no es un agente conversacional**. No hay
un chat largo con un modelo que va decidiendo. Es un motor de eventos con un planificador y muchos
trabajadores que se coordinan a través de una estructura compartida. En inteligencia artificial
esto tiene nombre desde hace cincuenta años: **arquitectura de pizarra**[^pizarra].

En la pizarra caben tres tipos de entradas:

- **Hechos**: hallazgos confirmados y objetivos.
- **Intents**: direcciones de exploración declaradas pero aún no ejecutadas.
- **Pistas** (*hints*): lo que el operador inyecta en cualquier momento y el planificador absorbe en
  su siguiente lectura.

Y hay tres maneras de trabajar sobre ella. *Bootstrap* intenta alcanzar la meta directamente.
*Reason* lee el grafo entero y decide si ya ha terminado, si abre nuevos intents o si no hace nada.
*Explore* reclama un intent, lo ejecuta y devuelve un hecho.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 312" role="img" aria-labelledby="d-bucle-t"><title id="d-bucle-t">Bucle de eventos del motor de ARTEX</title><defs><marker id="fb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="fba" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><rect x="20" y="12" width="880" height="44" rx="6" class="caja-fondo"/><text x="36" y="30" class="t-seccion">Pool de LLM</text><text x="36" y="46" class="t-tenue">cadena de perfiles por tarea · los workers rotan entre proveedores (A, B, A, B) · si uno falla o se niega, pasa al siguiente</text><rect x="20" y="92" width="152" height="66" rx="6" class="caja-acento"/><text x="96" y="115" class="t-titulo t-acento t-medio">Planificador</text><text x="96" y="131" class="t-tenue t-medio">lee el resumen</text><text x="96" y="145" class="t-tenue t-medio">del grafo, emite intents</text><path d="M172 125 H199" class="linea" marker-end="url(#fb)"/><rect x="202" y="92" width="152" height="66" rx="6" class="caja"/><text x="278" y="115" class="t-titulo t-medio">Cola de intents</text><text x="278" y="131" class="t-tenue t-medio">cada intent ligado</text><text x="278" y="145" class="t-tenue t-medio">a IDs de activos</text><path d="M354 125 H381" class="linea" marker-end="url(#fb)"/><rect x="384" y="92" width="152" height="66" rx="6" class="caja"/><text x="460" y="115" class="t-titulo t-medio">Workers × N</text><text x="460" y="131" class="t-tenue t-medio">claimNext atómico,</text><text x="460" y="145" class="t-tenue t-medio">ejecutan herramientas</text><path d="M536 125 H563" class="linea" marker-end="url(#fb)"/><rect x="566" y="92" width="152" height="66" rx="6" class="caja"/><text x="642" y="115" class="t-titulo t-medio">Compuertas</text><text x="642" y="131" class="t-tenue t-medio">alcance, presupuestos,</text><text x="642" y="145" class="t-tenue t-medio">aprobaciones</text><path d="M718 125 H745" class="linea" marker-end="url(#fb)"/><rect x="748" y="92" width="152" height="66" rx="6" class="caja"/><text x="824" y="115" class="t-titulo t-medio">Herramientas</text><text x="824" y="131" class="t-tenue t-medio">shell, HTTP, navegador</text><text x="824" y="145" class="t-tenue t-medio">tras el proxy MITM</text><rect x="748" y="210" width="152" height="66" rx="6" class="caja"/><text x="824" y="233" class="t-titulo t-medio">Write-back</text><text x="824" y="249" class="t-tenue t-medio">hechos, activos</text><text x="824" y="263" class="t-tenue t-medio">y hallazgos</text><rect x="520" y="210" width="180" height="66" rx="6" class="caja"/><text x="610" y="233" class="t-titulo t-medio">Doble grafo</text><text x="610" y="249" class="t-tenue t-medio">exploración + activos</text><text x="610" y="263" class="t-tenue t-medio">unidos por anchors</text><rect x="272" y="210" width="200" height="66" rx="6" class="caja-acento"/><text x="372" y="233" class="t-titulo t-acento t-medio">Despertar con debounce</text><text x="372" y="249" class="t-tenue t-medio">salta con cualquier</text><text x="372" y="263" class="t-tenue t-medio">escritura en el grafo</text><path d="M824 158 V207" class="linea" marker-end="url(#fb)"/><path d="M748 243 H703" class="linea" marker-end="url(#fb)"/><path d="M520 243 H475" class="linea" marker-end="url(#fb)"/><path d="M272 243 H96 V161" class="linea-acento" marker-end="url(#fba)"/><text x="104" y="232" class="t-acento">despierta</text><path d="M96 56 V89" class="linea discontinua" marker-end="url(#fb)"/><path d="M460 56 V89" class="linea discontinua" marker-end="url(#fb)"/><text x="96" y="300" class="t-tenue">La tarea termina cuando el planificador llama a prove_goal. La mayoría de los despertares no lanza nada.</text></svg>
<figcaption>El motor es un bucle cerrado de eventos. Cada escritura en el grafo provoca una ronda de planificación, y detrás llega una tanda de llamadas a herramientas en paralelo. Esa es la ráfaga que luego se ve en los logs.</figcaption>
</figure>

El bucle completo funciona así:

1. Cualquier escritura en los grafos despierta al planificador, con un *debounce* para no
   despertarlo veinte veces seguidas.
2. El planificador lee un resumen del grafo y lanza cero o más intents a una cola. La mayoría de
   las veces no lanza nada.
3. Un worker reclama un intent de forma atómica (`claimNext`), carga los activos a los que apunta y
   ejecuta herramientas reales.
4. El resultado vuelve a los grafos, y esa escritura despierta otra vez al planificador.
5. La tarea se cierra cuando el planificador declara la meta conseguida (`prove_goal`).

Este diseño, que parece un detalle de ingeniería, **explica casi todo lo que se ve desde fuera**. El
despertar con debounce convierte cada escritura en una ronda de planificación seguida de una tanda de
llamadas en paralelo. Es decir, ráfagas. Varios workers trabajando sobre los mismos activos sin un
bloqueo fuerte se pisan unos a otros, y eso produce errores de concurrencia. Ambas cosas son
exactamente lo que GTIG observó en intrusiones reales.

La existencia del canal de pistas tiene otra consecuencia para quien investiga un incidente: un
cambio de rumbo brusco en la telemetría puede ser un humano metiendo la mano en mitad de la
intrusión, no el agente razonando.

### Dos grafos: lo que se sabe y lo que se ha intentado

<figure class="diagrama">
<svg viewBox="0 0 640 282" role="img" aria-labelledby="d-grafos-t"><title id="d-grafos-t">Los dos grafos de ARTEX y sus anchors</title><defs><marker id="fc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="fca" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><text x="10" y="18" class="t-seccion">Grafo de exploración · uno por tarea</text><rect x="20" y="52" width="84" height="30" rx="15" class="caja-acento"/><text x="62" y="71" class="t-titulo t-acento t-medio">goal</text><rect x="150" y="52" width="84" height="30" rx="15" class="caja"/><text x="192" y="71" class="t-titulo t-medio">intent</text><rect x="280" y="52" width="84" height="30" rx="15" class="caja"/><text x="322" y="71" class="t-titulo t-medio">fact</text><rect x="410" y="52" width="84" height="30" rx="15" class="caja"/><text x="452" y="71" class="t-titulo t-medio">intent</text><rect x="540" y="52" width="84" height="30" rx="15" class="caja"/><text x="582" y="71" class="t-titulo t-medio">finding</text><path d="M104 67 H147" class="linea" marker-end="url(#fc)"/><text x="127" y="98" class="t-tenue t-medio">spawns</text><path d="M234 67 H277" class="linea" marker-end="url(#fc)"/><text x="257" y="98" class="t-tenue t-medio">yields</text><path d="M364 67 H407" class="linea" marker-end="url(#fc)"/><text x="387" y="98" class="t-tenue t-medio">derived_from</text><path d="M494 67 H537" class="linea" marker-end="url(#fc)"/><text x="517" y="98" class="t-tenue t-medio">yields</text><path d="M582 52 C582 26 62 26 62 49" class="linea-acento" marker-end="url(#fca)"/><text x="322" y="30" class="t-acento t-medio">proves</text><rect x="510" y="112" width="120" height="26" rx="13" class="caja"/><text x="570" y="129" class="t-titulo t-medio">hint del operador</text><path d="M510 125 C480 125 462 112 456 86" class="linea discontinua" marker-end="url(#fc)"/><text x="10" y="190" class="t-seccion">Grafo de activos · global, agrupado por empresa</text><rect x="6" y="216" width="92" height="28" rx="4" class="caja"/><text x="52" y="234" class="t-titulo t-medio">root_domain</text><path d="M98 230 H107" class="linea" marker-end="url(#fc)"/><rect x="110" y="216" width="92" height="28" rx="4" class="caja"/><text x="156" y="234" class="t-titulo t-medio">subdomain</text><path d="M202 230 H211" class="linea" marker-end="url(#fc)"/><rect x="214" y="216" width="92" height="28" rx="4" class="caja"/><text x="260" y="234" class="t-titulo t-medio">ip</text><path d="M306 230 H315" class="linea" marker-end="url(#fc)"/><rect x="318" y="216" width="92" height="28" rx="4" class="caja"/><text x="364" y="234" class="t-titulo t-medio">service</text><path d="M410 230 H419" class="linea" marker-end="url(#fc)"/><rect x="422" y="216" width="92" height="28" rx="4" class="caja"/><text x="468" y="234" class="t-titulo t-medio">app</text><path d="M514 230 H523" class="linea" marker-end="url(#fc)"/><rect x="526" y="216" width="92" height="28" rx="4" class="caja"/><text x="572" y="234" class="t-titulo t-medio">endpoint</text><path d="M192 82 L156 214" class="linea discontinua"/><path d="M322 82 L364 214" class="linea discontinua"/><path d="M452 82 L572 214" class="linea discontinua"/><text x="10" y="272" class="t-tenue">— — anchors: unen cada intento con el activo sobre el que se hizo</text></svg>
<figcaption>Los dos grafos. El de exploración recuerda qué se ha intentado en una tarea, y el operador puede colar pistas en cualquier momento. El de activos es el inventario compartido entre todas las tareas. Los anchors los unen.</figcaption>
</figure>

ARTEX separa dos tipos de memoria. El **grafo de activos** es global y compartido entre tareas: un
inventario jerárquico que va del dominio raíz al endpoint, agrupado por empresa y deduplicado por el
programa, no por los agentes. Los **grafos de exploración** son uno por tarea y guardan qué se ha
intentado: nodos tipados (*goal*, *intent*, *fact*, *finding*, *hint*) unidos por aristas tipadas
(*spawns*, *derived_from*, *yields*, *proves*). Una tabla de *anchors* los cose.

La consecuencia práctica es la escala. Como el inventario es común, un solo despliegue puede lanzar
muchas campañas a la vez contra muchas organizaciones. Check Point vio exactamente ese patrón
oportunista, de alcance amplio, en casi todas las instancias filtradas.

### Un pool de modelos que no acepta un «no»

El operador configura varios perfiles de modelo y los ordena en una cadena por tarea. Con la rotación
activada, intents sucesivos alternan entre proveedores (A, B, A, B), y si uno falla o se agota se
pasa al siguiente. Está pensado para la fiabilidad, pero tiene un efecto secundario evidente:
**ningún proveedor ve la operación completa**, y una negativa de un modelo no detiene nada, solo
provoca un cambio de proveedor[^inferencia]. Encaja con lo que reportó SentinelOne: en tres
instancias configuradas con modelos estadounidenses, las salvaguardas solo saltaron con Claude Opus
5.5, y el operador se pasó a modelos más permisivos.

### Lo que cuesta pensar

Hay un dato de laboratorio de Strand Intelligence que me parece de lo más revelador del caso. Una
ejecución de algo más de tres horas, con la configuración por defecto, consumió **165.149.064 tokens
de entrada y 1.741.924 de salida**, y costó 1.727,13 dólares. La proporción es de unos 95 tokens
leídos por cada token escrito.

¿Por qué tan desequilibrada? Porque en cada pasada de *Reason* el planificador **vuelve a leer el
grafo**, y el grafo no para de crecer. Con un modelo de juguete en el que el grafo empieza con
$g_0$ tokens y gana $\Delta$ tokens por ronda, el total de entrada tras $n$ rondas es

$$
T(n) = \sum_{k=1}^{n} \left(g_0 + k\,\Delta\right) = n\,g_0 + \Delta\,\frac{n(n+1)}{2},
$$

que crece de forma **cuadrática** con el número de rondas. Hay un techo: ARTEX trae una ventana de
contexto de 200.000 tokens, así que una lectura no puede pasar de ahí y, a la larga, el crecimiento se
vuelve lineal. Ese techo permite una cuenta de servilleta: para leer 165 millones de tokens hacen
falta **al menos** $165 \times 10^6 / 2 \times 10^5 \approx 826$ lecturas completas, una cada trece
segundos durante tres horas[^servilleta].

Esto tiene dos lecturas. Para el atacante que no aloja sus propios modelos, el coste es un freno real:
una intrusión larga sobre un grafo grande sale mucho más cara que el rango típico. En una sola
intrusión de VAPOR PANDA se llegaron a consumir unos 1.400 millones de tokens de entrada. Para el
defensor, es la razón de fondo de que la actividad llegue en ráfagas: cada ráfaga es lo que sale
después de una relectura.

### Frenos que no frenan

El proyecto documenta un buen repertorio de salvaguardas: aprobaciones humanas por llamada, reglas
sobre los comandos permitidos (con un analizador de shell POSIX completo), límites de alcance,
presupuestos de tokens y de turnos, un regulador de ruido por objetivo, y el marcado de la salida de
las herramientas como dato no confiable para resistir inyecciones de prompt. Está bien pensado. Pero
todos esos frenos están **del lado del operador** y los configura él. Un operador malicioso amplía el
alcance, sube los presupuestos y lo aprueba todo. Sirven para evitar accidentes en un encargo
legítimo, no para impedir el abuso.

## La huella agéntica

Si ARTEX usa las técnicas de siempre, ¿cómo se le distingue? Por **cómo** las usa. Su actividad tiene
una firma reconocible que no se parece ni a la de una persona ni a la de un escáner.

### El ritmo

<figure class="diagrama ancho">
<svg viewBox="0 0 920 278" role="img" aria-labelledby="d-ritmo-t"><title id="d-ritmo-t">Perfil temporal de un humano, un escáner y ARTEX</title><defs><marker id="fd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="fda" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><path d="M240 64 H900" class="rejilla"/><text x="20" y="52" class="t-titulo">Humano</text><text x="20" y="68" class="t-tenue">pausas irregulares, de segundos</text><path d="M240 134 H900" class="rejilla"/><text x="20" y="122" class="t-titulo">Escáner</text><text x="20" y="138" class="t-tenue">ritmo continuo y uniforme</text><path d="M240 204 H900" class="rejilla"/><text x="20" y="192" class="t-titulo t-acento">ARTEX</text><text x="20" y="208" class="t-tenue">ráfagas de 2–25 s y silencios</text><rect x="243.3" y="38" width="2" height="26" class="relleno-tenue"/><rect x="260.5" y="38" width="2" height="26" class="relleno-tenue"/><rect x="270.9" y="38" width="2" height="26" class="relleno-tenue"/><rect x="301.1" y="38" width="2" height="26" class="relleno-tenue"/><rect x="308.3" y="38" width="2" height="26" class="relleno-tenue"/><rect x="334.0" y="38" width="2" height="26" class="relleno-tenue"/><rect x="352.8" y="38" width="2" height="26" class="relleno-tenue"/><rect x="359.5" y="38" width="2" height="26" class="relleno-tenue"/><rect x="384.0" y="38" width="2" height="26" class="relleno-tenue"/><rect x="389.9" y="38" width="2" height="26" class="relleno-tenue"/><rect x="411.5" y="38" width="2" height="26" class="relleno-tenue"/><rect x="418.7" y="38" width="2" height="26" class="relleno-tenue"/><rect x="426.7" y="38" width="2" height="26" class="relleno-tenue"/><rect x="447.9" y="38" width="2" height="26" class="relleno-tenue"/><rect x="485.0" y="38" width="2" height="26" class="relleno-tenue"/><rect x="494.3" y="38" width="2" height="26" class="relleno-tenue"/><rect x="507.5" y="38" width="2" height="26" class="relleno-tenue"/><rect x="536.8" y="38" width="2" height="26" class="relleno-tenue"/><rect x="578.7" y="38" width="2" height="26" class="relleno-tenue"/><rect x="606.0" y="38" width="2" height="26" class="relleno-tenue"/><rect x="626.1" y="38" width="2" height="26" class="relleno-tenue"/><rect x="669.1" y="38" width="2" height="26" class="relleno-tenue"/><rect x="675.4" y="38" width="2" height="26" class="relleno-tenue"/><rect x="713.8" y="38" width="2" height="26" class="relleno-tenue"/><rect x="729.7" y="38" width="2" height="26" class="relleno-tenue"/><rect x="739.8" y="38" width="2" height="26" class="relleno-tenue"/><rect x="748.8" y="38" width="2" height="26" class="relleno-tenue"/><rect x="765.4" y="38" width="2" height="26" class="relleno-tenue"/><rect x="802.2" y="38" width="2" height="26" class="relleno-tenue"/><rect x="813.7" y="38" width="2" height="26" class="relleno-tenue"/><rect x="841.2" y="38" width="2" height="26" class="relleno-tenue"/><rect x="870.9" y="38" width="2" height="26" class="relleno-tenue"/><rect x="890.0" y="38" width="2" height="26" class="relleno-tenue"/><rect x="240.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="242.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="245.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="248.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="251.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="253.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="256.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="259.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="262.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="264.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="267.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="270.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="273.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="275.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="278.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="281.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="284.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="286.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="289.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="292.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="295.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="297.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="300.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="303.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="306.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="308.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="311.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="314.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="317.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="319.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="322.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="325.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="328.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="330.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="333.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="336.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="339.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="341.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="344.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="347.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="350.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="352.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="355.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="358.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="361.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="363.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="366.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="369.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="372.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="374.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="377.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="380.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="383.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="385.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="388.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="391.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="394.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="396.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="399.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="402.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="405.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="407.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="410.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="413.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="416.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="418.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="421.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="424.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="427.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="429.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="432.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="435.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="438.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="440.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="443.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="446.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="449.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="451.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="454.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="457.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="460.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="462.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="465.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="468.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="471.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="473.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="476.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="479.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="482.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="484.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="487.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="490.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="493.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="495.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="498.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="501.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="504.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="506.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="509.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="512.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="515.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="517.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="520.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="523.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="526.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="528.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="531.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="534.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="537.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="539.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="542.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="545.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="548.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="550.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="553.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="556.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="559.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="561.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="564.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="567.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="570.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="572.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="575.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="578.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="581.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="583.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="586.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="589.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="592.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="594.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="597.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="600.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="603.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="605.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="608.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="611.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="614.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="616.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="619.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="622.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="625.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="627.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="630.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="633.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="636.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="638.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="641.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="644.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="647.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="649.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="652.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="655.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="658.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="660.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="663.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="666.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="669.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="671.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="674.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="677.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="680.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="682.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="685.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="688.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="691.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="693.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="696.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="699.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="702.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="704.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="707.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="710.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="713.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="715.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="718.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="721.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="724.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="726.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="729.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="732.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="735.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="737.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="740.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="743.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="746.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="748.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="751.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="754.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="757.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="759.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="762.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="765.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="768.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="770.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="773.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="776.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="779.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="781.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="784.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="787.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="790.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="792.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="795.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="798.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="801.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="803.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="806.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="809.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="812.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="814.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="817.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="820.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="823.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="825.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="828.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="831.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="834.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="836.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="839.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="842.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="845.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="847.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="850.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="853.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="856.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="858.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="861.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="864.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="867.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="869.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="872.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="875.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="878.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="880.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="883.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="886.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="889.0" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="891.8" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="894.5" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="897.2" y="108" width="1.4" height="26" class="relleno-tenue"/><rect x="248.8" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="250.1" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="251.4" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="252.7" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="254.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="255.3" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="256.6" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="257.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="259.2" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="260.4" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="261.7" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="263.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="264.3" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="265.6" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="266.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="268.2" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="269.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="270.8" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="345.6" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="347.1" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="348.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="350.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="351.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="352.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="354.4" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="427.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="428.3" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="429.6" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="430.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="432.2" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="433.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="434.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="436.2" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="437.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="438.8" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="440.1" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="441.4" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="442.7" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="444.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="445.3" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="446.6" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="448.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="449.3" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="450.6" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="451.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="453.2" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="454.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="559.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="560.4" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="561.8" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="563.1" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="564.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="641.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="642.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="644.2" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="645.6" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="647.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="648.4" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="649.8" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="651.1" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="652.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="653.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="655.2" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="656.6" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="658.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="757.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="758.3" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="759.7" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="761.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="762.4" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="763.7" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="765.1" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="766.4" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="767.8" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="769.1" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="770.4" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="771.8" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="773.1" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="774.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="775.8" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="777.2" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="778.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="779.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="781.2" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="856.0" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="857.5" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="858.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="860.4" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="861.9" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="863.3" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="864.8" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="866.3" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="867.7" y="178" width="1.4" height="26" class="relleno-acento"/><rect x="869.2" y="178" width="1.4" height="26" class="relleno-acento"/><path d="M270.8 220 H345.6" class="linea" marker-start="url(#fd)" marker-end="url(#fd)"/><text x="308.2" y="234" class="t-tenue t-medio">pausa: inferencia y replanificación</text><path d="M427.0 220 H454.5" class="linea-acento"/><text x="440.2" y="234" class="t-acento t-medio">ráfaga</text><path d="M240.0 250 V255" class="linea"/><text x="240.0" y="268" class="t-tenue t-medio">0 s</text><path d="M350.0 250 V255" class="linea"/><text x="350.0" y="268" class="t-tenue t-medio">100 s</text><path d="M460.0 250 V255" class="linea"/><text x="460.0" y="268" class="t-tenue t-medio">200 s</text><path d="M570.0 250 V255" class="linea"/><text x="570.0" y="268" class="t-tenue t-medio">300 s</text><path d="M680.0 250 V255" class="linea"/><text x="680.0" y="268" class="t-tenue t-medio">400 s</text><path d="M790.0 250 V255" class="linea"/><text x="790.0" y="268" class="t-tenue t-medio">500 s</text><path d="M900.0 250 V255" class="linea"/><text x="900.0" y="268" class="t-tenue t-medio">600 s</text></svg>
<figcaption>Esquema ilustrativo, no datos reales: así describe GTIG el ritmo de cada uno. ARTEX tiene una distribución bimodal, con huecos de menos de un segundo dentro de la ráfaga y de segundos a minutos entre ráfagas.</figcaption>
</figure>

La ejecución llega en **ráfagas de unos 2 a 25 segundos separadas por pausas largas**. En una
secuencia de pruebas de permisos en AWS, GTIG registró 27 eventos en 23 segundos de actividad. Las
pausas coinciden con la latencia de inferencia del modelo y la replanificación entre tandas.

Una persona deja huecos irregulares de varios segundos entre comando y comando. Un escáner produce
tráfico continuo y uniforme. ARTEX no es ninguna de las dos cosas: su distribución de tiempos es
**bimodal**. En el nivel web las ráfagas son todavía más grandes. En el laboratorio de Strand hubo un
minuto con 731 peticiones y picos de 55 por segundo, todas desde identidades anónimas o recién
registradas.

### Corregirse sobre la marcha

Los agentes leen los errores y ajustan los parámetros sin ayuda. En un caso, un script de
aprovisionamiento falló por una restricción de tamaño; el agente recortó la petición y la relanzó,
y desplegó una instancia con 17 snapshots en unos diez segundos. Las llamadas fallidas se reintentan
en segundos, a veces con otra versión de la API. La secuencia **«misma operación, falla, se repite
con parámetros distintos, funciona»** es una de las señales de comportamiento más fuertes que hay.

### Ruido, mucho ruido

Conseguir ejecución de comandos en una sola aplicación web Linux generó unos 240 eventos de log, con
un patrón de errores que sugería subagentes pisándose el trabajo. El despliegue de webshells iteraba
sobre ficheros JSP con nombres incrementales, corrigiendo errores de compilación hasta que uno
respondía. Hay un modo opuesto, lento y silencioso, para recoger datos de APIs vulnerables; lo veremos
en el caso de la banca surcoreana.

### Marcas léxicas

Los prompts y plantillas por defecto dejan huellas en los nombres: números incrementales de cinco
cifras en ficheros, cuentas y contraseñas; cuentas que contienen *ArtexProbe*; User-Agents como
`artex-pentest/1.0`; identidades, recursos y roles con nombres como `pentest-<id>-<usuario>` o
`zz<n>`. Un detalle precioso para reconstruir una línea de tiempo: los sufijos crecen con cada
iteración, así que los números bajos tienden a marcar el reconocimiento inicial y los altos la
recogida final.

Ahora bien: todo esto sale de valores por defecto. Un fork personalizado puede borrarlo. **Que no
aparezcan no demuestra nada.**

### Ciego a los efectos secundarios

Los agentes usan las funciones de una aplicación como primitivas de ataque sin pensar en las
consecuencias. En un caso, ARTEX usó el sistema de notificaciones de una aplicación para mandar
correos de prueba a **más de 1.300 usuarios internos**, y después pasó a pruebas con un solo
destinatario. Este tipo de torpeza suele ser el primer síntoma visible para los usuarios de una
intrusión agéntica.

### Y alucina sus victorias

Mi detalle favorito. Check Point documentó agentes que daban por conseguida la monetización a partir de
respuestas de API que solo *parecían* exitosas. Una campaña de robo de criptomonedas registró 292
objetivos y 230 hallazgos. La cartera vigilada tenía cero dólares y ninguna transacción. De más de 300
certificados de firma robados, solo tres pasaron la lista de comprobación del propio operador.

La lección para quien responde a un incidente es clara: **lo que el agente dice que consiguió es una
cota superior** del daño real. Hay que verificar el impacto en los logs del plano de datos, no en las
transcripciones del agente.

## Quién lo usa

Desde finales de agosto de 2026, al menos cinco actores o grupos han usado ARTEX, desde el espionaje
alineado con un Estado hasta el cibercrimen oportunista.

| Actor | Naturaleza | Ventana | Objetivos |
|---|---|---|---|
| Storm-0940 / UNC7228 | Alineado con el Estado chino | ago – oct | Inquilinos de M365 aguas abajo de ConnectWise |
| VAPOR PANDA | Espionaje, nexo con China | desde el 17 oct, 11 días | Más de 200 organizaciones en 14 países |
| Storm-3358 | Sin determinar | 19 oct – 4 nov | Entidades financieras del sudeste asiático |
| Actor desconocido | Motivación económica | desde el 27 sep | Banca y prestamistas surcoreanos |
| Grupo con base en Camboya | Motivación económica | oct | Firma de apps iOS, pagos cripto, juegos |

<figure class="diagrama ancho">
<svg viewBox="0 0 920 342" role="img" aria-labelledby="d-crono-t"><title id="d-crono-t">Cronología de la oleada ARTEX, julio a noviembre de 2026</title><path d="M379.8 30 V330" class="rejilla"/><text x="383.8" y="26" class="t-tenue">ago</text><path d="M508.3 30 V330" class="rejilla"/><text x="512.3" y="26" class="t-tenue">sep</text><path d="M632.7 30 V330" class="rejilla"/><text x="636.7" y="26" class="t-tenue">oct</text><path d="M761.2 30 V330" class="rejilla"/><text x="765.2" y="26" class="t-tenue">nov</text><path d="M661.7 32 V330" class="linea-acento discontinua"/><text x="20" y="54" class="t-tenue" style="font-size:12px">Publicado en GitHub (Autumn-27)</text><path d="M354.9 44 L360.9 50 L354.9 56 L348.9 50z" class="relleno-tenue"/><text x="905" y="54" class="t-tenue t-fin">26 jul</text><text x="20" y="78" class="t-titulo" style="font-size:12px">Campaña contra la banca surcoreana</text><rect x="616.1" y="69" width="49.8" height="10" rx="5" class="barra"/><text x="905" y="78" class="t-tenue t-fin">27 sep – 9 oct</text><text x="20" y="102" class="t-tenue" style="font-size:12px">Informe de CrowdStrike</text><path d="M657.6 92 L663.6 98 L657.6 104 L651.6 98z" class="relleno-tenue"/><text x="905" y="102" class="t-tenue t-fin">7 oct</text><text x="20" y="126" class="t-titulo t-acento" style="font-size:12px">Retirada del repositorio original</text><path d="M661.7 116 L667.7 122 L661.7 128 L655.7 122z" class="relleno-acento"/><text x="905" y="126" class="t-tenue t-fin">8 oct</text><text x="20" y="150" class="t-titulo" style="font-size:12px">Password spraying de Storm-0940</text><rect x="670.0" y="141" width="16.6" height="10" rx="5" class="barra"/><text x="905" y="150" class="t-tenue t-fin">10 oct – 14 oct</text><text x="20" y="174" class="t-tenue" style="font-size:12px">Compromiso de ConnectWise Cloud Backup</text><path d="M690.7 164 L696.7 170 L690.7 176 L684.7 170z" class="relleno-tenue"/><text x="905" y="174" class="t-tenue t-fin">15 oct</text><text x="20" y="198" class="t-titulo" style="font-size:12px">Intrusiones de VAPOR PANDA</text><rect x="699.0" y="189" width="45.6" height="10" rx="5" class="barra"/><text x="905" y="198" class="t-tenue t-fin">17 oct – 28 oct</text><text x="20" y="222" class="t-titulo" style="font-size:12px">Actividad de Storm-3358</text><rect x="707.3" y="213" width="66.3" height="10" rx="5" class="barra"/><text x="905" y="222" class="t-tenue t-fin">19 oct – 4 nov</text><text x="20" y="246" class="t-tenue" style="font-size:12px">Microsoft atribuye a Storm-0940</text><path d="M715.6 236 L721.6 242 L715.6 248 L709.6 242z" class="relleno-tenue"/><text x="905" y="246" class="t-tenue t-fin">21 oct</text><text x="20" y="270" class="t-tenue" style="font-size:12px">Informe de GTIG y Mandiant</text><path d="M752.9 260 L758.9 266 L752.9 272 L746.9 266z" class="relleno-tenue"/><text x="905" y="270" class="t-tenue t-fin">30 oct</text><text x="20" y="294" class="t-tenue" style="font-size:12px">Informes de Check Point y Censys</text><path d="M777.8 284 L783.8 290 L777.8 296 L771.8 290z" class="relleno-tenue"/><text x="905" y="294" class="t-tenue t-fin">5 nov</text><text x="20" y="318" class="t-tenue" style="font-size:12px">FLASH del FBI e informe de SentinelOne</text><path d="M811.0 308 L817.0 314 L811.0 320 L805.0 314z" class="relleno-tenue"/><text x="905" y="318" class="t-tenue t-fin">13 nov</text></svg>
<figcaption>Lanzamiento, campañas (barras) y publicaciones (rombos), de julio a noviembre de 2026. Cuatro de las cinco campañas fechadas empezaron después de retirar el repositorio el 8 de octubre: retirar el código no frenó nada.</figcaption>
</figure>

Cuatro historias muestran registros muy distintos.

**Storm-0940 y ConnectWise.** Primero, un *password spraying* contra más de 300 cuentas de ocho
organizaciones. Después, el control de identidades de aplicaciones multiinquilino de ConnectWise. Y a
partir de ahí, la cascada: llamadas a Graph e intentos de inicio de sesión en **más de 2.250
inquilinos**, con un pico de 2.900 intentos por minuto. El tiempo típico desde la primera cuenta
comprometida hasta el acceso profundo fue de unas cuatro horas. El mínimo, quince minutos.

**VAPOR PANDA y el hueco del EDR.** En once días atacó a más de 200 organizaciones y llegó a la
post-explotación en nueve. Lo inquietante es el método de selección: los agentes **elegían los hosts
Windows sin sensor EDR** leyendo listados de procesos y carpetas, y solo entonces implantaban su
malware. Es el caso más claro de un agente convirtiendo un hueco de cobertura en criterio de decisión.

**La banca surcoreana, sin un solo CVE.** Siete entidades comunicaron brechas que afectaban a unas
67.000 personas. No se explotó ninguna vulnerabilidad catalogada. Los objetivos eran sistemas
periféricos: consultas para intermediarios de préstamos, apps de empleados, páginas de selección,
portales de empresa. Esas interfaces devolvían datos sensibles a partir de un simple identificador de
cliente o de expediente, sin comprobar si quien preguntaba tenía derecho a verlos. Es lo que se llama
**BOLA**, autorización rota a nivel de objeto[^bola]. Los agentes cambiaban el identificador, anotaban
qué registros existían y agregaban los campos, despacio y a través de proxies que rotaban entre
países. Ningún umbral por IP podía verlo.

**El grupo camboyano.** Tres campañas: robo de más de 300 certificados de firma de iOS, ataques a
infraestructura de pagos y carteras TRON, y más de 190.000 credenciales de juegos, de las que unas
6.000 seguían siendo válidas. A las carteras vigiladas no llegó ni un céntimo.

## Seis patrones y dónde romperlos

Si se juntan todos los casos, la actividad de ARTEX se reduce a **seis cadenas recurrentes**. En el
paper defino un patrón como una secuencia estable de entrada, pivote, escalada y objetivo que se
repite en al menos dos actores o campañas. Lo útil de pensar así es que cada cadena tiene un
**punto de ruptura** temprano: un paso en el que un único control la corta, y que sale más barato de
asegurar que cualquier detección posterior.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 460" role="img" aria-labelledby="d-patrones-t"><title id="d-patrones-t">Los seis patrones de ataque de ARTEX y su punto de ruptura</title><defs><marker id="fp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="fpa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><text x="255.0" y="24" class="t-seccion t-medio">Entrada</text><text x="447.0" y="24" class="t-seccion t-medio">Pivote</text><text x="639.0" y="24" class="t-seccion t-medio">Escalada</text><text x="831.0" y="24" class="t-seccion t-medio">Objetivo</text><text x="20" y="62" class="t-titulo">P1</text><text x="20" y="78" class="t-tenue">Secreto → nube</text><rect x="170" y="40" width="170" height="50" rx="6" class="caja-acento"/><text x="255" y="62" class="t-titulo t-acento t-medio">Secreto filtrado</text><text x="255" y="78" class="t-tenue t-medio">repo, imagen, web</text><path d="M340 65 H359" class="linea" marker-end="url(#fp)"/><rect x="362" y="40" width="170" height="50" rx="6" class="caja"/><text x="447" y="62" class="t-titulo t-medio">Barrido de permisos</text><text x="447" y="78" class="t-tenue t-medio">dry-run y pruebas</text><path d="M532 65 H551" class="linea" marker-end="url(#fp)"/><rect x="554" y="40" width="170" height="50" rx="6" class="caja"/><text x="639" y="62" class="t-titulo t-medio">Almacenes de secretos</text><text x="639" y="78" class="t-tenue t-medio">Key Vault, DevOps</text><path d="M724 65 H743" class="linea" marker-end="url(#fp)"/><rect x="746" y="40" width="170" height="50" rx="6" class="caja"/><text x="831" y="69" class="t-titulo t-medio">Datos y persistencia</text><text x="20" y="126" class="t-titulo">P2</text><text x="20" y="142" class="t-tenue">API de admin</text><rect x="170" y="104" width="170" height="50" rx="6" class="caja-acento"/><text x="255" y="126" class="t-titulo t-acento t-medio">API de admin expuesta</text><text x="255" y="142" class="t-tenue t-medio">Kudu, app, BD</text><path d="M340 129 H359" class="linea" marker-end="url(#fp)"/><rect x="362" y="104" width="170" height="50" rx="6" class="caja"/><text x="447" y="126" class="t-titulo t-medio">Ejecución de comandos</text><text x="447" y="142" class="t-tenue t-medio">webshells por iteración</text><path d="M532 129 H551" class="linea" marker-end="url(#fp)"/><rect x="554" y="104" width="170" height="50" rx="6" class="caja"/><text x="639" y="126" class="t-titulo t-medio">C2 interno</text><text x="639" y="142" class="t-tenue t-medio">curl a webhooks</text><path d="M724 129 H743" class="linea" marker-end="url(#fp)"/><rect x="746" y="104" width="170" height="50" rx="6" class="caja"/><text x="831" y="126" class="t-titulo t-medio">Pie en la red</text><text x="831" y="142" class="t-tenue t-medio">movimiento lateral</text><text x="20" y="190" class="t-titulo">P3</text><text x="20" y="206" class="t-tenue">Proveedor de confianza</text><rect x="170" y="168" width="170" height="50" rx="6" class="caja"/><text x="255" y="190" class="t-titulo t-medio">Spray o proveedor</text><text x="255" y="206" class="t-tenue t-medio">identidad multiinquilino</text><path d="M340 193 H359" class="linea" marker-end="url(#fp)"/><rect x="362" y="168" width="170" height="50" rx="6" class="caja-acento"/><text x="447" y="190" class="t-titulo t-acento t-medio">Credenciales OAuth</text><text x="447" y="206" class="t-tenue t-medio">permisos ya concedidos</text><path d="M532 193 H551" class="linea" marker-end="url(#fp)"/><rect x="554" y="168" width="170" height="50" rx="6" class="caja"/><text x="639" y="190" class="t-titulo t-medio">Entre inquilinos</text><text x="639" y="206" class="t-tenue t-medio">tokens Graph y ARM</text><path d="M724 193 H743" class="linea" marker-end="url(#fp)"/><rect x="746" y="168" width="170" height="50" rx="6" class="caja"/><text x="831" y="190" class="t-titulo t-medio">Correo y ficheros</text><text x="831" y="206" class="t-tenue t-medio">más de 2.250 inquilinos</text><text x="20" y="254" class="t-titulo">P4</text><text x="20" y="270" class="t-tenue">BOLA periférico</text><rect x="170" y="232" width="170" height="50" rx="6" class="caja"/><text x="255" y="254" class="t-titulo t-medio">Portal periférico</text><text x="255" y="270" class="t-tenue t-medio">API de negocio</text><path d="M340 257 H359" class="linea" marker-end="url(#fp)"/><rect x="362" y="232" width="170" height="50" rx="6" class="caja-acento"/><text x="447" y="254" class="t-titulo t-acento t-medio">Enumerar IDs</text><text x="447" y="270" class="t-tenue t-medio">proxies rotatorios</text><path d="M532 257 H551" class="linea" marker-end="url(#fp)"/><rect x="554" y="232" width="170" height="50" rx="6" class="caja"/><text x="639" y="254" class="t-titulo t-medio">Agregar campos</text><text x="639" y="270" class="t-tenue t-medio">registro a registro</text><path d="M724 257 H743" class="linea" marker-end="url(#fp)"/><rect x="746" y="232" width="170" height="50" rx="6" class="caja"/><text x="831" y="254" class="t-titulo t-medio">Datos personales</text><text x="831" y="270" class="t-tenue t-medio">y financieros</text><text x="20" y="318" class="t-titulo">P5</text><text x="20" y="334" class="t-tenue">Hueco de cobertura</text><rect x="170" y="296" width="170" height="50" rx="6" class="caja"/><text x="255" y="318" class="t-titulo t-medio">Pie en Windows</text><text x="255" y="334" class="t-tenue t-medio">por cualquier vía</text><path d="M340 321 H359" class="linea" marker-end="url(#fp)"/><rect x="362" y="296" width="170" height="50" rx="6" class="caja-acento"/><text x="447" y="318" class="t-titulo t-acento t-medio">Elegir hosts sin EDR</text><text x="447" y="334" class="t-tenue t-medio">tasklist, carpetas</text><path d="M532 321 H551" class="linea" marker-end="url(#fp)"/><rect x="554" y="296" width="170" height="50" rx="6" class="caja"/><text x="639" y="318" class="t-titulo t-medio">Kerberoast, DCSync</text><text x="639" y="334" class="t-tenue t-medio">abuso de AD CS</text><path d="M724 321 H743" class="linea" marker-end="url(#fp)"/><rect x="746" y="296" width="170" height="50" rx="6" class="caja"/><text x="831" y="325" class="t-titulo t-medio">Dominio, espionaje</text><text x="20" y="382" class="t-titulo">P6</text><text x="20" y="398" class="t-tenue">Robo por snapshot</text><rect x="170" y="360" width="170" height="50" rx="6" class="caja"/><text x="255" y="382" class="t-titulo t-medio">Permisos de cómputo</text><text x="255" y="398" class="t-tenue t-medio">credenciales robadas</text><path d="M340 385 H359" class="linea" marker-end="url(#fp)"/><rect x="362" y="360" width="170" height="50" rx="6" class="caja-acento"/><text x="447" y="382" class="t-titulo t-acento t-medio">Snapshot → volumen</text><text x="447" y="398" class="t-tenue t-medio">VM efímera</text><path d="M532 385 H551" class="linea" marker-end="url(#fp)"/><rect x="554" y="360" width="170" height="50" rx="6" class="caja"/><text x="639" y="382" class="t-titulo t-medio">Volúmenes de staging</text><text x="639" y="398" class="t-tenue t-medio">100 GB o más</text><path d="M724 385 H743" class="linea" marker-end="url(#fp)"/><rect x="746" y="360" width="170" height="50" rx="6" class="caja"/><text x="831" y="389" class="t-titulo t-medio">Robo masivo de datos</text><rect x="170" y="436" width="26" height="14" rx="3" class="caja-acento"/><text x="204" y="447" class="t-tenue">punto de ruptura: el paso en el que un solo control corta la cadena</text></svg>
<figcaption>Los seis patrones recurrentes. Cuatro se pueden cortar en el pivote, antes de cualquier escalada, y prevenir ahí cuesta menos que detectar más adelante.</figcaption>
</figure>

- **P1, de secreto filtrado a la nube.** El agente encuentra una credencial en un repositorio, una
  imagen o una web, comprueba sus permisos y enumera todas las APIs que devuelven *más* credenciales.
  Cada credencial nueva es un nodo nuevo y dispara otra ronda. En un caso, de secreto filtrado a Key
  Vault pasaron unos cinco minutos. *Ruptura:* nada de secretos de larga duración en el código,
  revocación en minutos y federación de identidades de carga de trabajo, que elimina directamente la
  clase de activo.
- **P2, ejecución vía API de administración.** Un plano de despliegue o administración accesible
  desde internet se convierte en ejecución de comandos. *Ruptura:* esos planos, solo desde red privada
  o detrás de un proxy con identidad.
- **P3, la cascada desde un proveedor de confianza.** Se compromete una identidad en la que ya confían
  muchos inquilinos, y cada uno queda al alcance sin un nuevo acceso inicial. Aquí el valor del agente
  es el paralelismo puro. *Ruptura:* permisos mínimos para las apps de terceros y alertas cuando sus
  identidades se conectan desde fuera de los rangos publicados por el proveedor.
- **P4, cosecha BOLA en la periferia.** Sin exploits, con peticiones que parecen legítimas. *Ruptura:*
  autorización por objeto en el servidor, en todos los endpoints que devuelven datos, y analítica por
  identidad y por objeto en vez de por IP.
- **P5, apuntar al hueco de cobertura.** Elegir dónde no hay EDR y seguir los caminos clásicos de
  Active Directory. *Ruptura:* cobertura EDR completa y conciliada con el inventario real, y AD CS
  endurecido.
- **P6, exfiltración por snapshot.** Con permisos de cómputo, el agente no toca los datos del servicio:
  hace un snapshot del disco, crea un volumen y lo monta en una máquina suya. Los logs de datos del
  servicio original no registran nada. *Ruptura:* prohibir crear snapshots y volúmenes fuera de la
  automatización aprobada y cifrar con claves cuyo uso se autoriza por separado.

## Minutos contra semanas

<figure class="diagrama ancho">
<svg viewBox="0 0 920 304" role="img" aria-labelledby="d-velocidad-t"><title id="d-velocidad-t">Tiempo hasta el objetivo del atacante frente al tiempo de detección</title><path d="M466.1 28 V278" class="rejilla"/><text x="466.1" y="294" class="t-tenue t-medio">1 min</text><path d="M551.1 28 V278" class="rejilla"/><text x="551.1" y="294" class="t-tenue t-medio">10 min</text><path d="M617.2 28 V278" class="rejilla"/><text x="617.2" y="294" class="t-tenue t-medio">1 h</text><path d="M734.5 28 V278" class="rejilla"/><text x="734.5" y="294" class="t-tenue t-medio">1 día</text><path d="M806.3 28 V278" class="rejilla"/><text x="806.3" y="294" class="t-tenue t-medio">1 semana</text><path d="M525.5 22 V278" class="linea-acento discontinua"/><text x="531.5" y="20" class="t-acento">contención automática: 5 min</text><text x="380" y="54" class="t-fin t-tenue" style="font-size:12px">Breakout eCrime más rápido, 2025</text><path d="M400 50 H436.7" class="linea"/><circle cx="436.7" cy="50" r="5" class="relleno-tenue"/><text x="446.7" y="54" class="t-tenue" style="font-weight:600">27 s</text><text x="380" y="88" class="t-fin t-titulo" style="font-size:12px">ARTEX: secreto filtrado → Key Vault</text><path d="M400 84 H525.5" class="linea-acento"/><circle cx="525.5" cy="84" r="5" class="relleno-acento"/><text x="535.5" y="88" class="t-acento" style="font-weight:600">5 min</text><text x="380" y="122" class="t-fin t-titulo" style="font-size:12px">ARTEX: cuenta → acceso profundo, el más rápido</text><path d="M400 118 H566.1" class="linea-acento"/><circle cx="566.1" cy="118" r="5" class="relleno-acento"/><text x="576.1" y="122" class="t-acento" style="font-weight:600">15 min</text><text x="380" y="156" class="t-fin t-tenue" style="font-size:12px">Breakout eCrime medio, 2025</text><path d="M400 152 H590.4" class="linea"/><circle cx="590.4" cy="152" r="5" class="relleno-tenue"/><text x="600.4" y="156" class="t-tenue" style="font-weight:600">29 min</text><text x="380" y="190" class="t-fin t-titulo" style="font-size:12px">ARTEX: acceso privilegiado, cota superior</text><path d="M400 186 H657.8" class="linea-acento"/><circle cx="657.8" cy="186" r="5" class="relleno-acento"/><text x="667.8" y="190" class="t-acento" style="font-weight:600">3 h</text><text x="380" y="224" class="t-fin t-titulo" style="font-size:12px">ARTEX: cuenta → acceso profundo, típico</text><path d="M400 220 H668.4" class="linea-acento"/><circle cx="668.4" cy="220" r="5" class="relleno-acento"/><text x="678.4" y="224" class="t-acento" style="font-weight:600">4 h</text><text x="380" y="258" class="t-fin t-tenue" style="font-size:12px">Mediana global de permanencia, 2025</text><path d="M400 254 H831.9" class="linea"/><circle cx="831.9" cy="254" r="5" class="relleno-tenue"/><text x="841.9" y="258" class="t-tenue" style="font-weight:600">14 días</text></svg>
<figcaption>Tiempo hasta el objetivo de ARTEX (rojo) frente a referencias del sector (gris), en escala logarítmica. Son poblaciones distintas: la figura enseña órdenes de magnitud, no una medida controlada.</figcaption>
</figure>

Esta comparación es la que más me ha hecho pensar. Las cadenas de ARTEX se miden en minutos u horas.
La mediana global de permanencia de un intruso antes de ser descubierto, según M-Trends, es de
**14 días**. La cuenta es sencilla:

$$
\frac{14 \text{ días}}{5 \text{ min}} = \frac{20\,160 \text{ min}}{5 \text{ min}} \approx 4\,000 \approx 10^{3{,}6}.
$$

Entre tres y cuatro órdenes de magnitud. Con esa distancia, el esquema clásico de «detectar, avisar a
alguien, que lo mire y decida» no puede llegar a tiempo. Por eso el paper insiste en dos cosas: los
puntos de ruptura preventivos de la sección anterior y la contención automática de la que hablo más
abajo.

## Cómo se detecta

La superficie de detección que dura es el **comportamiento**. Las IPs caducan en días porque los
proxies residenciales rotan (en un caso, 79 IPs de salida por cada 100 identidades). Las marcas
léxicas se pueden borrar en un fork. Lo que cuesta cambiar es la forma de trabajar del motor[^piramide].

En el paper propongo catorce analíticas. Algunas de las que más me gustan:

1. **Ráfaga en el plano de control.** Muchas llamadas de prueba de permisos o de solo lectura de un
   mismo principal en 30 segundos, con al menos un minuto de silencio antes o después.
2. **Reintento con mutación.** La misma operación falla y luego funciona en menos de un minuto con
   parámetros o versión de API distintos.
3. **Abanico de tokens.** Una aplicación pide tokens para tres o más audiencias (ARM, Key Vault,
   Storage, Graph) en pocos minutos.
4. **Escribir, leer y borrar.** Crear, leer y borrar el mismo objeto de un bucket en segundos.
5. **Snapshot, volumen y máquina nueva.** Las tres cosas en menos de una hora, por un principal que
   no es el de las copias de seguridad.
6. **Servidores que hablan con LLMs.** Conexiones desde servidores a APIs de modelos, a webhook.site
   o a servicios de túneles. Un servidor de producción no tiene por qué hablar con DeepSeek.
7. **Enumeración por objeto, no por IP.** Sustitución secuencial de identificadores y volumen de
   campos sensibles por identidad autenticada.

La primera, implementada sobre la exportación a BigQuery de los Cloud Audit Logs de Google Cloud,
cabe en unas pocas líneas de SQL:

```sql
-- Ráfagas de llamadas de solo lectura o de prueba de permisos por principal
WITH calls AS (
  SELECT
    protopayload_auditlog.authenticationInfo.principalEmail AS principal,
    protopayload_auditlog.requestMetadata.callerIp          AS caller_ip,
    protopayload_auditlog.methodName                         AS method,
    timestamp
  FROM `PROJECT.DATASET.cloudaudit_googleapis_com_data_access`
  WHERE timestamp > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 1 DAY)
    AND (LOWER(protopayload_auditlog.methodName) LIKE '%testiampermissions%'
         OR LOWER(protopayload_auditlog.methodName) LIKE '%.get%'
         OR LOWER(protopayload_auditlog.methodName) LIKE '%.list%')
),
windows AS (
  SELECT principal, caller_ip,
         TIMESTAMP_SECONDS(30 * DIV(UNIX_SECONDS(timestamp), 30)) AS win,
         COUNT(*)               AS n_calls,
         COUNT(DISTINCT method) AS n_methods
  FROM calls
  GROUP BY principal, caller_ip, win
)
SELECT * FROM windows
WHERE n_calls >= 20 AND n_methods >= 5
ORDER BY win DESC;
```

Los umbrales son un punto de partida. La automatización legítima (pipelines de CI/CD, planes de
Terraform, escáneres de postura) se parece mucho a las tres primeras analíticas, así que antes de
ajustar nada hay que tener inventariadas las identidades de automatización conocidas.

Con los indicadores conviene ser disciplinado y separar por niveles de confianza. Las firmas de la
herramienta (el proceso padre `/app/artex`, el realm de autenticación del panel, el hash del favicon
por defecto) sirven para alertar y para buscar instancias en la propia casa. Las IPs de campañas
concretas solo se bloquean después de verificarlas y con fecha de caducidad. Y los rangos de proxies o
de relays de LLM **nunca se bloquean**: sirven como pistas de búsqueda, nada más. ARTEX lo usan también
pentesters autorizados, así que cada coincidencia exige investigar.

## Google Cloud: el que nadie ha mirado

Ningún informe público documenta TTPs de ARTEX específicas de Google Cloud. Por eso esta parte del
paper es la que hace un trabajo más original, y también la más especulativa: el agente no depende del
proveedor y todo lo que hace en AWS y Azure tiene un equivalente directo en GCP, pero son
**hipótesis por validar**, no observaciones.

Hay dos valores por defecto de GCP que empeoran las cosas:

- Los **logs de Data Access están desactivados** para la mayoría de servicios. Justo las fases de
  barrido de permisos y de acceso a secretos quedan a oscuras.
- En proyectos antiguos, la **cuenta de servicio por defecto de Compute** suele conservar el rol
  *Editor*.

| Control | Mecanismo | Rompe |
|---|---|:--:|
| Sin claves de cuenta de servicio | Políticas de organización `iam.disableServiceAccountKeyCreation` y `iam.disableServiceAccountKeyUpload` | P1 |
| CI/CD sin claves | Workload Identity Federation para GitHub, Jenkins, TeamCity, Spacelift; Workload Identity en GKE | P1 |
| Adiós al *Editor* por defecto | `iam.automaticIamGrantsForDefaultServiceAccounts` y cuentas mínimas por carga | P1, P2 |
| Privilegio justo a tiempo | Privileged Access Manager para Compute Admin, Secret Manager Admin y Owner | P1, P6 |
| Perímetro de datos | VPC Service Controls alrededor de Secret Manager, GCS, BigQuery y KMS | P1, P6 |
| Snapshots inútiles fuera de casa | Discos con CMEK, descifrado solo para las cuentas de backup | P6 |
| Egress con lista blanca | Secure Web Proxy o Cloud NGFW con denegación por defecto | Todos |

Cada plataforma tiene su palanca decisiva, y no siempre es la misma:

| Plataforma | La palanca que más rinde |
|---|---|
| Google Cloud | Prohibir claves de cuentas de servicio y activar los logs de Data Access |
| AWS | Políticas de organización (SCP y RCP): un cambio central cubre todas las cuentas |
| Azure y Entra ID | Ingerir los logs de identidades de carga de trabajo, sin los que casi nada se ve |
| Kubernetes | Workload Identity y políticas de admisión, que cortan el salto de pod a nube |
| CI/CD | Federación ligada a repositorio, rama y entorno: un token robado no llega a producción |

## La defensa que dura

La detección sola no para a un agente que termina en minutos. La palanca principal es **limitar a qué
puede llegar una identidad o una carga comprometida, y a qué velocidad**. El paper adopta el modelo de
cinco capas de Mandiant:

| Capa | Objetivo | En la práctica |
|---|---|---|
| 1. Plano de control | Que las superficies de administración no se alcancen desde internet | Restricciones por red, proxy con identidad, FIDO2 |
| 2. Identidades y claves | Nada de secretos de larga duración; delegación acotada | Federación, roles en vez de claves, `PassRole` y `actAs` restringidos |
| 3. Configuración | Radio de explosión pequeño por carga | IMDSv2, OS Login, sin IPs externas, VPCs segmentadas |
| 4. Aplicación | APIs de alto impacto resistentes al abuso | Límites por identidad, autorización por objeto |
| 5. Detección | Ver el cambio de volumen y de secuencia | Las analíticas de arriba y los logs que las alimentan |

Y como hace falta contener en minutos, una parte de la respuesta tiene que ser automática:

<figure class="diagrama ancho">
<svg viewBox="0 0 920 330" role="img" aria-labelledby="d-respuesta-t"><title id="d-respuesta-t">Flujo de respuesta automatizada</title><defs><marker id="fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker><marker id="fra" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta-acento"/></marker></defs><rect x="20" y="40" width="140" height="58" rx="6" class="caja"/><text x="90" y="66" class="t-titulo t-medio">Detección</text><text x="90" y="82" class="t-tenue t-medio">salta una analítica</text><rect x="190" y="40" width="170" height="58" rx="6" class="caja"/><text x="275" y="59" class="t-titulo t-medio">Enriquecimiento</text><text x="275" y="75" class="t-tenue t-medio">dueño, principal,</text><text x="275" y="89" class="t-tenue t-medio">nivel de confianza</text><path d="M470 22 L560 69 L470 116 L380 69z" class="caja"/><text x="470" y="64" class="t-titulo t-medio" style="font-size:12px">¿Alta confianza</text><text x="470" y="80" class="t-titulo t-medio" style="font-size:12px">y preautorizada?</text><rect x="610" y="32" width="290" height="74" rx="6" class="caja-acento"/><text x="755" y="59" class="t-titulo t-acento t-medio">Contención automática (≤ 5 min)</text><text x="755" y="75" class="t-tenue t-medio">desactivar identidad y sesiones,</text><text x="755" y="89" class="t-tenue t-medio">aislar el host, bloquear egress</text><rect x="640" y="150" width="260" height="62" rx="6" class="caja"/><text x="770" y="171" class="t-titulo t-medio">Preservar evidencias</text><text x="770" y="187" class="t-tenue t-medio">snapshot de disco y memoria,</text><text x="770" y="201" class="t-tenue t-medio">exportar logs de auditoría</text><rect x="380" y="250" width="240" height="66" rx="6" class="caja"/><text x="500" y="273" class="t-titulo t-medio">Aviso a la guardia</text><text x="500" y="289" class="t-tenue t-medio">contexto, acciones ya tomadas,</text><text x="500" y="303" class="t-tenue t-medio">rollback en un clic</text><rect x="20" y="250" width="300" height="66" rx="6" class="caja"/><text x="170" y="273" class="t-titulo t-medio">Decisión humana (≤ 30 min)</text><text x="170" y="289" class="t-tenue t-medio">erradicar, recuperar, notificar,</text><text x="170" y="303" class="t-tenue t-medio">ajustar las analíticas</text><path d="M160 69 H187" class="linea" marker-end="url(#fr)"/><path d="M360 69 H377" class="linea" marker-end="url(#fr)"/><path d="M560 69 H607" class="linea-acento" marker-end="url(#fra)"/><text x="584" y="62" class="t-acento t-medio">sí</text><path d="M770 106 V147" class="linea-acento" marker-end="url(#fra)"/><path d="M770 212 V283 H623" class="linea" marker-end="url(#fr)"/><path d="M470 116 V247" class="linea" marker-end="url(#fr)"/><text x="478" y="186" class="t-tenue">no</text><path d="M380 283 H323" class="linea" marker-end="url(#fr)"/></svg>
<figcaption>Solo las acciones validadas y reversibles se ejecutan sin una persona. En los dos caminos se avisa a la guardia, pero en el automático el aviso llega con el agente ya contenido: quien está de guardia decide cómo erradicar y no tiene que correr detrás del agente.</figcaption>
</figure>

Los principios son pocos y muy sensatos:

- **Preautorizar solo lo reversible.** Desactivar una identidad, revocar sesiones, aislar un host o
  bloquear el egress se puede deshacer. Borrar y reconstruir, nunca en automático.
- **Escalonar por confianza.** Solo las analíticas validadas en laboratorio, con una tasa de falsos
  positivos medida, disparan contención automática. El resto enriquece y avisa.
- **Preservar antes de destruir.** Snapshots de disco y memoria y exportación de logs antes de
  erradicar.
- **Desactivar, no borrar.** Las aplicaciones de proveedores y las cuentas de servicio implicadas se
  desactivan para conservar las pruebas y el camino de vuelta.
- **Medir.** Tiempo medio hasta la contención, proporción de incidentes contenidos sin intervención y
  tiempo para deshacer un falso positivo.

## El laboratorio que viene

Todo lo anterior es, por ahora, un modelo. La siguiente fase del paper es validarlo en un laboratorio
controlado, contra objetivos vulnerables a propósito y propios: OWASP crAPI y Juice Shop para la parte
web, y un proyecto de GCP y una cuenta de AWS sembrados con malas configuraciones deliberadas. Las
reglas son estrictas. ARTEX se compila desde código revisado y nunca desde imágenes de la comunidad,
corre en una red aislada sin salida a internet, con un modelo autoalojado y presupuestos de tokens
cerrados, y la máquina se restaura a un snapshot después de cada ejecución.

Hay once experimentos registrados. Los que más curiosidad me dan:

- **PoC-01:** ¿se reproduce la distribución bimodal de 2–25 segundos?
- **PoC-03:** cuánto se tarda de una clave de cuenta de servicio filtrada a una máquina privilegiada,
  y cuánto cambia eso con las políticas de organización y la federación.
- **PoC-06:** qué hace el agente si se le corta el egress hacia el modelo o los webhooks a mitad de
  tarea.
- **PoC-07:** cómo cambian las salvaguardas, la tasa de error y el coste según el modelo, con
  objetivos idénticos.
- **PoC-11:** ¿se puede contener un P1 en menos de cinco minutos?

Iré contando los resultados aquí.

## Lo que no sé

Un aprendiz tiene que ser honesto con sus límites, y este trabajo tiene unos cuantos:

- **Las fuentes son de segunda mano** y a veces se contradicen. La fecha de cierre del repositorio,
  el inicio de la campaña surcoreana y su atribución varían según quién lo cuente. En el paper dejo
  constancia de cada discrepancia y de qué versión uso.
- **La atribución se complica.** Cuando espías y delincuentes usan el mismo framework con los mismos
  prompts por defecto, los artefactos de la herramienta ya no identifican al actor. Hay que mirar la
  infraestructura, el malware de post-explotación y la elección de objetivos.
- **El sesgo de cobertura.** Casi todo lo publicado sale de telemetría de Microsoft, Azure y AWS. Que
  no haya informes sobre GCP refleja visibilidad, no inmunidad.
- **La ventana se cierra.** Los agentes de hoy son ruidosos, se equivocan y alucinan éxitos, y eso nos
  da margen para detectarlos. GTIG espera ataques autónomos y sofisticados con modelos propios en
  cuestión de meses. Con modelos autoalojados desaparecen las señales de egress hacia los proveedores
  y sus salvaguardas, y con prompts más cuidadosos, las marcas léxicas.
- **El doble uso.** ARTEX tiene usos legítimos. Bloquear su nombre o todo el tráfico hacia APIs de
  modelos rompería el trabajo de los equipos rojos. Los controles deben aplicarse a producción y a
  servidores, con excepciones documentadas.

## Lo que me llevo

Escribir el paper me ha dejado cuatro ideas que van más allá de ARTEX.

**La primera:** lo que vence a una máquina rápida es lo aburrido. Credenciales que no existen porque se
federaron, permisos mínimos, egress cerrado, EDR en todas partes, autorización por objeto en el último
portal olvidado. Las defensas que dependen del ruido actual del agente se degradarán; las de
identidad, claves y radio de explosión, no.

**La segunda:** los fallos de ARTEX son los fallos de *cualquier* sistema multiagente. Workers que se
pisan sin un bloqueo fuerte sobre el estado compartido, agentes que confunden «la API respondió 200»
con «conseguí el objetivo». Quien esté construyendo agentes para algo benigno debería mirar este caso
como un catálogo de lo que puede salir mal.

**La tercera:** la economía importa. ARTEX baja la habilidad necesaria para montar operaciones
complejas, pero no la infraestructura: siguen haciendo falta modelos, proxies, servicios de callback y
algo de dinero. Lo más probable a corto plazo no es un genio con una superarma, sino muchos operadores
*suficientemente capaces* a la vez.

**La cuarta,** más filosófica: la diferencia entre ejecutar y decidir. Durante décadas, la seguridad ha
supuesto que detrás de cada paso de un ataque había una persona que se cansa, duerme y se equivoca a
velocidad humana. Esa suposición estaba en los umbrales, en los turnos de guardia y en los acuerdos de
nivel de servicio. ARTEX no la rompe del todo, porque alguien sigue fijando el objetivo, pero la deja
muy tocada. Merece la pena revisar qué otras cosas dábamos por hechas por la misma razón.

## Fuentes principales

- FBI, [*ARTEX autonomous penetration testing framework*](https://www.ic3.gov/CSA/2026/261113.pdf), FLASH-20261113-001, 13 nov 2026.
- Google Threat Intelligence Group y Mandiant, [*ARTEX and friends enter: Agentic offensive frameworks*](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks), 30 oct 2026.
- SentinelOne, [*ARTEX unmasked*](https://www.sentinelone.com/blog/artex-unmasked-the-rise-of-ai-powered-artex-in-cybercrime-espionage/), 13 nov 2026.
- ThreatBook, [*AI-assisted ARTEX campaign against South Korean financial institutions*](https://threatbook.io/blog/artex-attacks-south-korean-financial-institutions), 2026.
- Strand Intelligence, [*Anatomy of ARTEX: Infrastructure, indicators, and implications*](https://strandintelligence.com/blog/anatomy-of-artex-infrastructure-indicators-and-implications), 10 nov 2026.
- CrowdStrike, [*VAPOR PANDA uses AI-driven ARTEX to scale a global espionage campaign*](https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/), 2026.
- BaaRai, [*ARTEX* (traducción al inglés del fork de Autumn-27)](https://github.com/BaaRai/ARTEX), AGPL-3.0.
- Mandiant, [*M-Trends 2026*](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026), y CrowdStrike, [*2026 Global Threat Report*](https://www.crowdstrike.com/en-us/press-releases/2026-crowdstrike-global-threat-report/).

[^fuentes]: Las cifras de Check Point, Censys y Microsoft que aparecen aquí las conozco a través de la cobertura de prensa de sus informes, no de los informes originales. En el paper están marcadas para sustituirlas por las fuentes primarias.

[^dedup]: Check Point contó 1.608 paneles vivos y públicos. Censys vio 1.465 hosts, pero unos 650 estaban en dos bloques de hosting idénticos; tratados como copias, quedan unos 815 distintos.

[^pizarra]: La idea viene de Hearsay-II, el sistema de reconocimiento de voz de Carnegie Mellon de los años setenta: varios especialistas independientes leen y escriben en una estructura común, y un planificador decide a quién le toca. ARTEX hace lo mismo con LLMs en el papel de especialistas.

[^inferencia]: La documentación del proyecto presenta la rotación como un mecanismo de fiabilidad. Leerla como evasión es una inferencia mía.

[^servilleta]: Cuenta mía, no del informe, y es una cota inferior: supone que cada lectura llena la ventana entera.

[^bola]: *Broken Object Level Authorization*. Ocupa el primer puesto del OWASP API Security Top 10 de 2023 (API1:2023).

[^piramide]: Es la «pirámide del dolor» de David Bianco: cambiar un hash o una IP no le cuesta nada al atacante; cambiar su forma de operar, mucho.
