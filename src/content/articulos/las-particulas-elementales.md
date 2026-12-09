---
titulo: "Diecisiete partículas, tres familias: el modelo estándar por dentro"
resumen: Una visita guiada, con fórmulas y cifras que se pueden repetir con una calculadora, por la tabla de las partículas elementales. De dónde sale cada casilla, qué fija las masas, por qué los neutrinos lo complican todo y qué ha cambiado en 2025. Con una auditoría de mi propia aplicación divulgativa frente a los datos del PDG y un documento en formato IEEE con todo el detalle.
fecha: 2026-12-09
categoria: ciencia
etiquetas: [física, partículas, modelo estándar, quarks, Higgs, neutrinos, divulgación]
---

Hace un tiempo hice una aplicación web para contestar las preguntas de mi hija sobre de qué está hecho
el universo. Se llama [*Partículas elementales*](https://particulaselementales.netlify.app/) y su
[código](https://github.com/vthot4/particulas-elementales) es abierto. Tiene una cuadrícula con las
diecisiete partículas del modelo estándar, un universo en 3D, ocho simulaciones, un laboratorio de
colisiones, un quiz y un glosario, todo en español, inglés y euskera. Está pensada para una niña, así
que pasa por alto casi todo lo que hace interesante la física de partículas a quien ya sabe un poco:
¿por qué tres familias?, ¿de dónde sale la masa?, ¿qué pasa con los neutrinos?

Esta entrada es la otra cara: la visita técnica a la tabla que hay detrás de la aplicación, con
fórmulas y números que se pueden repetir con una calculadora. Y como a mitad de camino me puse a
comparar la aplicación con los datos oficiales, también cuenta lo que encontré: casi todo está bien,
pero había seis imprecisiones que solo se ven con la tabla del Particle Data Group delante. Ya están corregidas en la aplicación.

**El documento completo** está aquí: [*Las partículas elementales y sus familias: el Modelo Estándar por
dentro y el caso de una aplicación divulgativa*](../../papers/particulas-elementales.pdf) (PDF, 23
páginas, en español, en formato IEEE). Es un borrador sin revisión, escrito con el único objetivo de
aprender, así que puede contener errores. Los valores numéricos son los de la edición 2025 del *Review
of Particle Physics*[^pdg]; si vas a apoyarte en alguno, compruébalo antes en la fuente.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 356" role="img" aria-labelledby="d-tabla-t"><title id="d-tabla-t">Las 17 partículas del modelo estándar</title><text x="185.0" y="20" class="t-seccion t-medio">I generación</text><text x="349.0" y="20" class="t-seccion t-medio">II generación</text><text x="513.0" y="20" class="t-seccion t-medio">III generación</text><text x="677.0" y="20" class="t-seccion t-medio">bosones de gauge</text><text x="841.0" y="20" class="t-seccion t-medio">escalar</text><text x="14" y="60" class="t-titulo">quarks</text><text x="14" y="76" class="t-tenue">tipo up</text><rect x="110" y="34" width="150" height="62" rx="6" class="caja-fondo"/><text x="122" y="72" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">u</text><text x="250" y="60" class="t-tenue t-fin">up</text><text x="250" y="80" class="t-fin">2,16 MeV</text><rect x="274" y="34" width="150" height="62" rx="6" class="caja-fondo"/><text x="286" y="72" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">c</text><text x="414" y="60" class="t-tenue t-fin">charm</text><text x="414" y="80" class="t-fin">1,273 GeV</text><rect x="438" y="34" width="150" height="62" rx="6" class="caja-fondo"/><text x="450" y="72" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">t</text><text x="578" y="60" class="t-tenue t-fin">top</text><text x="578" y="80" class="t-fin">172,56 GeV</text><rect x="602" y="34" width="150" height="62" rx="6" class="caja-acento"/><text x="614" y="72" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">g</text><text x="742" y="60" class="t-tenue t-fin">gluón</text><text x="742" y="80" class="t-fin">0</text><rect x="766" y="34" width="150" height="62" rx="6" class="caja-acento"/><text x="778" y="72" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">H</text><text x="906" y="60" class="t-tenue t-fin">Higgs</text><text x="906" y="80" class="t-fin">125,20 GeV</text><text x="14" y="130" class="t-titulo">quarks</text><text x="14" y="146" class="t-tenue">tipo down</text><rect x="110" y="104" width="150" height="62" rx="6" class="caja-fondo"/><text x="122" y="142" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">d</text><text x="250" y="130" class="t-tenue t-fin">down</text><text x="250" y="150" class="t-fin">4,70 MeV</text><rect x="274" y="104" width="150" height="62" rx="6" class="caja-fondo"/><text x="286" y="142" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">s</text><text x="414" y="130" class="t-tenue t-fin">strange</text><text x="414" y="150" class="t-fin">93,5 MeV</text><rect x="438" y="104" width="150" height="62" rx="6" class="caja-fondo"/><text x="450" y="142" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">b</text><text x="578" y="130" class="t-tenue t-fin">bottom</text><text x="578" y="150" class="t-fin">4,183 GeV</text><rect x="602" y="104" width="150" height="62" rx="6" class="caja-acento"/><text x="614" y="142" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">γ</text><text x="742" y="130" class="t-tenue t-fin">fotón</text><text x="742" y="150" class="t-fin">0</text><text x="14" y="200" class="t-titulo">leptones</text><text x="14" y="216" class="t-tenue">cargados</text><rect x="110" y="174" width="150" height="62" rx="6" class="caja"/><text x="122" y="212" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">e⁻</text><text x="250" y="200" class="t-tenue t-fin">electrón</text><text x="250" y="220" class="t-fin">0,511 MeV</text><rect x="274" y="174" width="150" height="62" rx="6" class="caja"/><text x="286" y="212" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">μ⁻</text><text x="414" y="200" class="t-tenue t-fin">muón</text><text x="414" y="220" class="t-fin">105,66 MeV</text><rect x="438" y="174" width="150" height="62" rx="6" class="caja"/><text x="450" y="212" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">τ⁻</text><text x="578" y="200" class="t-tenue t-fin">tau</text><text x="578" y="220" class="t-fin">1,777 GeV</text><rect x="602" y="174" width="150" height="62" rx="6" class="caja-acento"/><text x="614" y="212" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">Z⁰</text><text x="742" y="200" class="t-tenue t-fin">bosón Z</text><text x="742" y="220" class="t-fin">91,188 GeV</text><text x="14" y="270" class="t-titulo">leptones</text><text x="14" y="286" class="t-tenue">neutros</text><rect x="110" y="244" width="150" height="62" rx="6" class="caja"/><text x="122" y="282" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">ν<tspan baseline-shift="sub" style="font-size:11px">e</tspan></text><text x="250" y="270" class="t-tenue t-fin">ν electrónico</text><text x="250" y="290" class="t-fin">&lt; 0,45 eV</text><rect x="274" y="244" width="150" height="62" rx="6" class="caja"/><text x="286" y="282" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">ν<tspan baseline-shift="sub" style="font-size:11px">μ</tspan></text><text x="414" y="270" class="t-tenue t-fin">ν muónico</text><text x="414" y="290" class="t-fin">&lt; 0,45 eV</text><rect x="438" y="244" width="150" height="62" rx="6" class="caja"/><text x="450" y="282" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">ν<tspan baseline-shift="sub" style="font-size:11px">τ</tspan></text><text x="578" y="270" class="t-tenue t-fin">ν tau</text><text x="578" y="290" class="t-fin">&lt; 0,45 eV</text><rect x="602" y="244" width="150" height="62" rx="6" class="caja-acento"/><text x="614" y="282" class="t-titulo" style="font-size:24px;font-family:var(--f-texto)">W±</text><text x="742" y="270" class="t-tenue t-fin">bosón W</text><text x="742" y="290" class="t-fin">80,369 GeV</text></svg>
<figcaption>Las diecisiete casillas, con la misma disposición que tiene la aplicación: tres generaciones de quarks y leptones, los bosones de gauge y el Higgs. Las masas son las del PDG 2025; la de los neutrinos es el límite directo de KATRIN, porque su valor exacto no se conoce.</figcaption>
</figure>

## Diecisiete casillas, sesenta y una partículas

El número diecisiete es un convenio de recuento. Si cuentas por separado los tres colores de cada quark,
las antipartículas, las dos cargas del $W$ y los ocho gluones, salen **sesenta y una** partículas
distintas: 36 de quarks, 12 de leptones, 8 gluones, 1 fotón, 2 $W$, 1 $Z$ y 1 Higgs. Lo que no es
convenio es la *estructura*, y cabe en tres frases:

- La materia viene en **tres copias** casi idénticas salvo en la masa (las generaciones o familias).
- Las fuerzas vienen de **tres simetrías de gauge**, y cada una trae sus bosones.
- La masa de casi todo sale del acoplamiento a **un único campo**, el de Higgs.

Lo que sigue es un recorrido por esas tres frases. Faltan la gravedad, que no encaja en el marco
cuántico del modelo, y el 95 % del balance energético del universo, que es materia y energía oscuras[^planck].

## De los campos a las fuerzas

Una partícula relativista no se puede describir con la mecánica cuántica de una sola partícula. Si
confinas un electrón en una región menor que su longitud de onda Compton reducida,
$\lambda_C = \hbar/(mc) \approx 386$ fm, la incertidumbre en el momento es del orden de $mc$ y hay
energía de sobra para crear pares electrón–positrón. El número de partículas deja de conservarse, y la
respuesta es tomar como objeto fundamental el *campo*: una magnitud definida en cada punto cuyas
excitaciones cuantizadas son las partículas. Dos electrones son idénticos porque son excitaciones del
mismo campo.

Los campos de espín ½ (quarks y leptones) obedecen la ecuación de Dirac,
$(i\gamma^\mu\partial_\mu - m)\psi = 0$, que tiene soluciones de energía positiva y negativa: de ahí
las antipartículas. Los de espín 1 (los bosones de gauge) cumplen las ecuaciones de Maxwell o de Proca,
y el de espín 0 es el Higgs.

El ingrediente que da forma al modelo es la **invariancia de gauge local**. Si exiges que el lagrangiano
de un fermión libre no cambie al multiplicar el campo por una fase que depende del punto,
$\psi \to e^{i\alpha(x)}\psi$, tienes que sustituir la derivada por una covariante,
$D_\mu = \partial_\mu + ieQA_\mu$, y en ella aparece un campo vectorial: el fotón. La conservación de la
carga y la interacción electromagnética salen del mismo requisito[^noether]. Yang y Mills lo extendieron
en 1954 a simetrías no abelianas, y el modelo estándar usa el grupo

$$
G_\text{ME} = \mathrm{SU}(3)_C \times \mathrm{SU}(2)_L \times \mathrm{U}(1)_Y,
$$

que trae $8 + 3 + 1 = 12$ bosones de gauge sin masa en la teoría de partida: ocho gluones, tres $W^i$ y
un $B$. La ruptura de la simetría electrodébil les da masa a tres de ellos (más abajo). El lagrangiano
completo se ordena en cuatro bloques,

$$
\mathcal{L}_\text{ME} = \mathcal{L}_\text{gauge} + \mathcal{L}_\text{fermiones} + \mathcal{L}_\text{Higgs} + \mathcal{L}_\text{Yukawa},
$$

con 19 parámetros libres: 3 acoplamientos de gauge, 2 del potencial de Higgs, 9 masas de fermiones
cargados, 4 de la matriz de mezcla de quarks y el ángulo $\theta_\text{QCD}$. Con masas y mezclas de
neutrinos son 26.

Hay un detalle que da miedo y es precioso. La interacción débil solo ve las componentes *levógiras* de
los fermiones, y de ahí sale una estructura que no es arbitraria:

| Campo | SU(3) | SU(2) | Hipercarga $Y$ | Contenido |
|---|---|---|---|---|
| $Q_L$ | 3 | 2 | $+1/6$ | $(u_L, d_L)$ |
| $u_R$ | 3 | 1 | $+2/3$ | $u_R$ |
| $d_R$ | 3 | 1 | $-1/3$ | $d_R$ |
| $L_L$ | 1 | 2 | $-1/2$ | $(\nu_{eL}, e_L)$ |
| $e_R$ | 1 | 1 | $-1$ | $e_R$ |
| $H$ | 1 | 2 | $+1/2$ | $(H^+, H^0)$ |

La carga eléctrica es $Q = T_3 + Y$. Para que la teoría sea consistente tienen que cancelarse las
*anomalías de gauge*, y con esta tabla se comprueba con papel y lápiz. Contando los fermiones levógiros
de una generación (los dextrógiros entran como antipartículas con hipercarga opuesta),

$$
\sum Y = 6\cdot\tfrac16 + 2\cdot(-\tfrac12) + 3\cdot(-\tfrac23) + 3\cdot\tfrac13 + 1 = 0,
\qquad
\sum Y^3 = \tfrac1{36} - \tfrac14 - \tfrac89 + \tfrac19 + 1 = 0.
$$

La cancelación liga el número de colores con las cargas: con $N_c = 3$ y cargas $2/3$ y $-1/3$ para los
quarks, el total solo se anula si hay un leptón cargado por cada pareja de quarks. Por eso quarks y
leptones tienen que venir juntos en cada familia.

## Tres familias, doce órdenes de magnitud

Las partículas de la primera generación, $u$, $d$, $e^-$ y $\nu_e$, bastan para construir toda la materia
estable: un protón es $uud$, un neutrón $udd$. Las otras dos generaciones son réplicas más pesadas que se
desintegran en la primera. El muón, por ejemplo, es un electrón 207 veces más pesado que vive
$2{,}197$ µs; como $c\tau_\mu = 658{,}6$ m, los muones que los rayos cósmicos crean a unos 15 km de altura
llegan al suelo gracias a la dilatación del tiempo. A la pregunta de Rabi cuando apareció, «¿y esto quién
lo ha encargado?», el modelo estándar no ha dado respuesta.

| Partícula | Masa (PDG 2025) | Carga |
|---|---|---|
| $u$ | $2{,}16 \pm 0{,}07$ MeV | $+2/3$ |
| $d$ | $4{,}70 \pm 0{,}07$ MeV | $-1/3$ |
| $s$ | $93{,}5 \pm 0{,}8$ MeV | $-1/3$ |
| $c$ | $1{,}2730 \pm 0{,}0046$ GeV | $+2/3$ |
| $b$ | $4{,}183 \pm 0{,}007$ GeV | $-1/3$ |
| $t$ | $172{,}56 \pm 0{,}31$ GeV | $+2/3$ |
| $e$ | $0{,}51099895$ MeV | $-1$ |
| $\mu$ | $105{,}6583755$ MeV | $-1$ |
| $\tau$ | $1776{,}93 \pm 0{,}09$ MeV | $-1$ |
| $\nu_{e,\mu,\tau}$ | $< 0{,}45$ eV (KATRIN) | $0$ |

<figure class="diagrama">
<svg viewBox="0 0 640 400" role="img" aria-labelledby="d-espectro-t"><title id="d-espectro-t">Espectro de masas de las partículas elementales</title><defs><marker id="fes" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker></defs><path d="M60 350 H620" class="rejilla"/><text x="52" y="354" class="t-tenue t-fin">10<tspan baseline-shift="super" style="font-size:8px">−2</tspan></text><path d="M60 304 H620" class="rejilla"/><text x="52" y="308" class="t-tenue t-fin">10<tspan baseline-shift="super" style="font-size:8px">0</tspan></text><path d="M60 258 H620" class="rejilla"/><text x="52" y="262" class="t-tenue t-fin">10<tspan baseline-shift="super" style="font-size:8px">2</tspan></text><path d="M60 212 H620" class="rejilla"/><text x="52" y="216" class="t-tenue t-fin">10<tspan baseline-shift="super" style="font-size:8px">4</tspan></text><path d="M60 166 H620" class="rejilla"/><text x="52" y="170" class="t-tenue t-fin">10<tspan baseline-shift="super" style="font-size:8px">6</tspan></text><path d="M60 120 H620" class="rejilla"/><text x="52" y="124" class="t-tenue t-fin">10<tspan baseline-shift="super" style="font-size:8px">8</tspan></text><path d="M60 74 H620" class="rejilla"/><text x="52" y="78" class="t-tenue t-fin">10<tspan baseline-shift="super" style="font-size:8px">10</tspan></text><path d="M60 28 H620" class="rejilla"/><text x="52" y="32" class="t-tenue t-fin">10<tspan baseline-shift="super" style="font-size:8px">12</tspan></text><text x="60" y="14" class="t-seccion">masa (eV)</text><rect x="96" y="312.1" width="28" height="21.8" class="caja-fondo"/><path d="M110 310.1 V292.5" class="linea" marker-end="url(#fes)"/><text x="132" y="326.4" class="t-tenue">ν₃ ≳ 0,05</text><text x="132" y="295.4" class="t-tenue">KATRIN: &lt; 0,45</text><circle cx="230" cy="172.7" r="5" class="relleno-tenue"/><text x="241" y="176.7">e</text><circle cx="230" cy="119.5" r="5" class="relleno-tenue"/><text x="241" y="123.5">μ</text><circle cx="230" cy="91.3" r="5" class="relleno-tenue"/><text x="241" y="95.3">τ</text><circle cx="350" cy="158.3" r="5" class="relleno-tenue"/><text x="361" y="162.3">u</text><circle cx="350" cy="94.6" r="5" class="relleno-tenue"/><text x="361" y="98.6">c</text><circle cx="350" cy="45.6" r="5" class="relleno-acento"/><text x="361" y="49.6">t</text><circle cx="460" cy="150.5" r="5" class="relleno-tenue"/><text x="471" y="154.5">d</text><circle cx="460" cy="120.7" r="5" class="relleno-tenue"/><text x="471" y="124.7">s</text><circle cx="460" cy="82.7" r="5" class="relleno-tenue"/><text x="471" y="86.7">b</text><circle cx="565" cy="53.2" r="4.5" class="relleno-tenue"/><circle cx="565" cy="51.9" r="4.5" class="relleno-tenue"/><circle cx="565" cy="48.8" r="4.5" class="relleno-tenue"/><text x="577" y="55.9">W, Z, H</text><text x="110" y="378" class="t-titulo t-medio">ν</text><text x="230" y="378" class="t-titulo t-medio">leptones</text><text x="350" y="378" class="t-titulo t-medio">quarks u</text><text x="460" y="378" class="t-titulo t-medio">quarks d</text><text x="565" y="378" class="t-titulo t-medio">bosones</text><path d="M200 172.7 H390" class="linea discontinua"/></svg>
<figcaption>Espectro de masas en escala logarítmica. Del electrón al top hay algo más de cinco órdenes de magnitud; con los neutrinos, doce. Los neutrinos solo tienen una cota inferior de unos 0,05 eV (por las oscilaciones) y una superior de 0,45 eV.</figcaption>
</figure>

Tres comprobaciones con calculadora, que me parecen de lo más redondo del modelo:

- **El top se desintegra antes de hadronizar.** Su anchura es $\Gamma_t = 1{,}42$ GeV, y entonces
  $\tau_t = \hbar/\Gamma_t \approx 4{,}6\times10^{-25}$ s. El tiempo típico de la hadronización es
  $\hbar/\Lambda_\text{QCD} \approx 3\times10^{-24}$ s, unas siete veces mayor. Es el único quark que se
  observa «desnudo», a través de sus productos, un $W$ y un $b$. Justo en el umbral de producción de
  pares $t\bar t$, CMS y ATLAS vieron en 2025 un exceso compatible con un estado casi ligado, el
  toponio[^toponio].
- **Solo hay tres neutrinos ligeros.** La anchura invisible del $Z$ es $499{,}3 \pm 1{,}5$ MeV, y el
  modelo predice $167{,}2$ MeV por cada especie, de modo que $N_\nu = 2{,}9840 \pm 0{,}0082$. Los
  experimentos de LEP contaron las familias sin ver una sola.
- **La vida del muón sale de la constante de Fermi.** $\Gamma = G_F^2 m_\mu^5/(192\pi^3)$, con
  $G_F = 1{,}1663788\times10^{-5}$ GeV$^{-2}$, da $2{,}19$ µs, un 0,5 % por debajo del valor medido
  (la diferencia son las correcciones radiativas).

Detrás de la tabla de masas hay otra de acoplamientos de Yukawa, $y_f = \sqrt2\,m_f/v$, que ya dibujé en
la entrada sobre [la interacción de Yukawa](../la-interaccion-de-yukawa/): del top, casi exactamente 1,
al electrón, $2{,}9\times10^{-6}$, un factor 340 000. El modelo no explica por qué.

## Neutrinos: el modelo estándar que no lo era

En el modelo original los neutrinos no tienen masa. Pero Super-Kamiokande en 1998 y SNO en 2002
demostraron que un neutrino producido con un sabor se detecta, tras recorrer una distancia, con otro
distinto. Eso solo es posible si los *autoestados de sabor* ($\nu_e, \nu_\mu, \nu_\tau$) son
combinaciones de *autoestados de masa* ($\nu_1, \nu_2, \nu_3$) con masas distintas. Con dos sabores,

$$
P(\nu_\alpha \to \nu_\beta) = \sin^2(2\theta)\,\sin^2\!\left(\frac{\Delta m^2 L}{4E}\right)
\qquad\text{con}\qquad
\frac{\Delta m^2 L}{4E} = 1{,}267\,\frac{\Delta m^2[\mathrm{eV}^2]\,L[\mathrm{km}]}{E[\mathrm{GeV}]}.
$$

La probabilidad depende de la diferencia de masas al cuadrado, no de las masas, así que las
oscilaciones miden $\Delta m^2_{ij} = m_i^2 - m_j^2$ pero no la escala absoluta.

<figure class="diagrama">
<svg viewBox="0 0 640 260" role="img" aria-labelledby="d-osc-t"><title id="d-osc-t">Probabilidad de supervivencia de un neutrino muónico</title><path d="M70.0 50 V210" class="rejilla"/><text x="70.0" y="228" class="t-tenue t-medio">0</text><path d="M205.0 50 V210" class="rejilla"/><text x="205.0" y="228" class="t-tenue t-medio">500</text><path d="M340.0 50 V210" class="rejilla"/><text x="340.0" y="228" class="t-tenue t-medio">1000</text><path d="M475.0 50 V210" class="rejilla"/><text x="475.0" y="228" class="t-tenue t-medio">1500</text><path d="M610.0 50 V210" class="rejilla"/><text x="610.0" y="228" class="t-tenue t-medio">2000</text><path d="M70 210.0 H610" class="rejilla"/><text x="62" y="214.0" class="t-tenue t-fin">0</text><path d="M70 130.0 H610" class="rejilla"/><text x="62" y="134.0" class="t-tenue t-fin">0,5</text><path d="M70 50.0 H610" class="rejilla"/><text x="62" y="54.0" class="t-tenue t-fin">1</text><path d="M70.0 50.0 L72.7 50.2 L75.4 50.6 L78.1 51.4 L80.8 52.5 L83.5 53.9 L86.2 55.7 L88.9 57.7 L91.6 60.0 L94.3 62.5 L97.0 65.4 L99.7 68.5 L102.4 71.8 L105.1 75.4 L107.8 79.2 L110.5 83.1 L113.2 87.3 L115.9 91.7 L118.6 96.1 L121.3 100.8 L124.0 105.5 L126.7 110.3 L129.4 115.2 L132.1 120.2 L134.8 125.2 L137.5 130.2 L140.2 135.2 L142.9 140.2 L145.6 145.2 L148.3 150.0 L151.0 154.8 L153.7 159.5 L156.4 164.1 L159.1 168.5 L161.8 172.8 L164.5 176.9 L167.2 180.8 L169.9 184.5 L172.6 188.0 L175.3 191.2 L178.0 194.2 L180.7 197.0 L183.4 199.4 L186.1 201.6 L188.8 203.5 L191.5 205.1 L194.2 206.4 L196.9 207.3 L199.6 208.0 L202.3 208.3 L205.0 208.4 L207.7 208.1 L210.4 207.5 L213.1 206.6 L215.8 205.3 L218.5 203.8 L221.2 202.0 L223.9 199.8 L226.6 197.4 L229.3 194.7 L232.0 191.8 L234.7 188.6 L237.4 185.2 L240.1 181.5 L242.8 177.6 L245.5 173.6 L248.2 169.3 L250.9 164.9 L253.6 160.4 L256.3 155.7 L259.0 150.9 L261.7 146.1 L264.4 141.1 L267.1 136.1 L269.8 131.1 L272.5 126.1 L275.2 121.1 L277.9 116.1 L280.6 111.2 L283.3 106.4 L286.0 101.6 L288.7 97.0 L291.4 92.5 L294.1 88.1 L296.8 83.9 L299.5 79.9 L302.2 76.0 L304.9 72.4 L307.6 69.1 L310.3 65.9 L313.0 63.0 L315.7 60.4 L318.4 58.1 L321.1 56.0 L323.8 54.2 L326.5 52.8 L329.2 51.6 L331.9 50.8 L334.6 50.2 L337.3 50.0 L340.0 50.1 L342.7 50.5 L345.4 51.3 L348.1 52.3 L350.8 53.7 L353.5 55.3 L356.2 57.3 L358.9 59.5 L361.6 62.0 L364.3 64.8 L367.0 67.9 L369.7 71.2 L372.4 74.7 L375.1 78.5 L377.8 82.4 L380.5 86.5 L383.2 90.9 L385.9 95.3 L388.6 99.9 L391.3 104.6 L394.0 109.5 L396.7 114.3 L399.4 119.3 L402.1 124.3 L404.8 129.3 L407.5 134.3 L410.2 139.3 L412.9 144.3 L415.6 149.2 L418.3 154.0 L421.0 158.7 L423.7 163.3 L426.4 167.7 L429.1 172.0 L431.8 176.2 L434.5 180.1 L437.2 183.9 L439.9 187.4 L442.6 190.7 L445.3 193.7 L448.0 196.5 L450.7 199.0 L453.4 201.2 L456.1 203.2 L458.8 204.8 L461.5 206.1 L464.2 207.2 L466.9 207.9 L469.6 208.3 L472.3 208.4 L475.0 208.2 L477.7 207.6 L480.4 206.8 L483.1 205.6 L485.8 204.1 L488.5 202.3 L491.2 200.2 L493.9 197.9 L496.6 195.3 L499.3 192.4 L502.0 189.2 L504.7 185.8 L507.4 182.2 L510.1 178.4 L512.8 174.3 L515.5 170.1 L518.2 165.7 L520.9 161.2 L523.6 156.6 L526.3 151.8 L529.0 147.0 L531.7 142.0 L534.4 137.1 L537.1 132.1 L539.8 127.0 L542.5 122.0 L545.2 117.0 L547.9 112.1 L550.6 107.3 L553.3 102.5 L556.0 97.8 L558.7 93.3 L561.4 88.9 L564.1 84.6 L566.8 80.6 L569.5 76.7 L572.2 73.1 L574.9 69.7 L577.6 66.5 L580.3 63.5 L583.0 60.9 L585.7 58.5 L588.4 56.4 L591.1 54.5 L593.8 53.0 L596.5 51.8 L599.2 50.9 L601.9 50.3 L604.6 50.0 L607.3 50.1 L610.0 50.4" class="linea-acento"/><path d="M203.9 50 V210" class="linea discontinua"/><text x="610" y="40" class="t-tenue t-fin">discontinua: T2K, 295 km / 0,6 GeV ≈ 490 km/GeV</text><text x="340" y="250" class="t-medio">L/E (km/GeV)</text><text x="70" y="40" class="t-seccion">P(ν<tspan baseline-shift="sub" style="font-size:8px">μ</tspan> → ν<tspan baseline-shift="sub" style="font-size:8px">μ</tspan>)</text></svg>
<figcaption>Supervivencia de un νμ con Δm² = 2,5 × 10⁻³ eV² y sen²2θ = 0,99. El primer mínimo cae en L/E ≈ 500 km/GeV, que es justo el cociente de T2K y el de los neutrinos atmosféricos que cruzan la Tierra.</figcaption>
</figure>

En el caso real, con tres sabores, la mezcla la describe la matriz de Pontecorvo–Maki–Nakagawa–Sakata,
con tres ángulos y una fase. Los valores aproximados de los ajustes globales son
$\sin^2\theta_{12} \approx 0{,}31$, $\sin^2\theta_{23} \approx 0{,}45$–$0{,}57$,
$\sin^2\theta_{13} \approx 0{,}022$, $\Delta m^2_{21} \approx 7{,}4\times10^{-5}$ eV² y
$|\Delta m^2_{31}| \approx 2{,}5\times10^{-3}$ eV². No se sabe qué neutrino es el más pesado (ordenación
normal o invertida), ni si la fase de violación de CP es grande.

La escala absoluta se acota por tres vías, y en 2025 hubo novedades en dos:

- **Cinemática de la desintegración beta.** KATRIN, con 259 días de datos del tritio, da
  $m_\nu < 0{,}45$ eV al 90 % de confianza[^katrin].
- **Cosmología.** Los neutrinos masivos modifican el crecimiento de estructuras. DESI, con datos del
  fondo cósmico de microondas, da $\sum m_\nu < 0{,}0642$ eV al 95 % en el modelo $\Lambda$CDM. El mínimo
  que exigen las oscilaciones es $0{,}059$ eV para la ordenación normal y $0{,}10$ eV para la invertida,
  así que el límite roza el primero y deja casi sin sitio al segundo, aunque depende del modelo
  cosmológico que supongas.
- **Desintegración doble beta sin neutrinos.** Solo existe si el neutrino es su propia antipartícula
  (de Majorana), y las vidas medias que se han excluido son de unos $10^{26}$ años.

Un neutrino con unos $0{,}05$ eV es más de un millón de veces más ligero que el electrón, y un
acoplamiento de Yukawa ordinario no da eso sin un ajuste fino. La explicación más popular es el
*balancín* (*seesaw*): si hay neutrinos dextrógiros con masa de Majorana $M_R$, el autoestado ligero pesa
$m_\nu \approx m_D^2/M_R$. Con $m_D \approx 100$ GeV y $m_\nu \approx 0{,}05$ eV sale
$M_R \approx 2\times10^{14}$ GeV. Es un orden de magnitud, no una predicción.

## Cuatro fuerzas, tres teorías cuánticas

| Interacción | Mediador | Acoplamiento | Alcance | Intensidad relativa |
|---|---|---|---|---|
| Fuerte (QCD) | 8 gluones, $m = 0$ | $\alpha_s(m_Z) = 0{,}118$ | $\approx 10^{-15}$ m (confinamiento) | $1$ |
| Electromagnética (QED) | fotón, $m < 10^{-18}$ eV | $\alpha = 1/137{,}036$ | infinito | $\approx 7\times10^{-3}$ |
| Débil | $W^\pm$ (80,369 GeV), $Z^0$ (91,188 GeV) | $\alpha_W \approx 0{,}034$ | $\approx 2{,}5\times10^{-18}$ m | $\approx 10^{-6}$ |
| Gravitatoria | gravitón (hipotético) | $Gm_p^2/\hbar c \approx 5{,}9\times10^{-39}$ | infinito | $\approx 10^{-39}$ |

La última columna es una convención de orden de magnitud para dos nucleones en contacto; depende del
proceso y de la energía. Entre dos protones, por ejemplo, la gravedad es $8\times10^{-37}$ veces la
repulsión eléctrica.

**Electromagnetismo.** La QED es la teoría física más precisa: el momento magnético anómalo del electrón,
$a_e = (g-2)/2$, se mide como $0{,}00115965218059(13)$ y se calcula como serie en $\alpha$ hasta cinco
lazos. El primer término, de Schwinger (1948), ya da $\alpha/2\pi = 0{,}001161$, con un 0,15 % de
diferencia. La constante $\alpha$ tampoco es constante: el vacío contiene pares virtuales que apantallan
la carga, y $\alpha^{-1}$ pasa de 137 a baja energía a 128 en la masa del $Z$.

**Cromodinámica.** Los gluones llevan color y forman un octeto, así que interaccionan entre sí. De ahí
sale la *libertad asintótica*: a un lazo,

$$
\alpha_s(Q) = \frac{\alpha_s(m_Z)}{1 + \dfrac{\beta_0\,\alpha_s(m_Z)}{2\pi}\ln(Q/m_Z)},
\qquad \beta_0 = 11 - \tfrac23 n_f,
$$

con $\alpha_s(m_Z) = 0{,}1180$. Como $\beta_0 > 0$, $\alpha_s$ *disminuye* con la energía; es lo contrario
que en QED y se debe a los gluones. A baja energía el campo de color se concentra en un
tubo, y el potencial entre un quark y un antiquark es aproximadamente $V(r) = -\tfrac43\alpha_s/r + \sigma r$
con $\sigma \approx 0{,}9$ GeV/fm. Esa tensión equivale a una fuerza constante de $1{,}4\times10^5$ N, unas
quince toneladas. Si separas el par, a eso de 1 fm la energía de la cuerda basta para crear otro par
$q\bar q$ y se rompe en dos trozos: nunca sale un quark suelto, sale otro hadrón.

**Interacción débil.** A energías muy inferiores a $m_W$ el intercambio de un $W$ se reduce a una
interacción puntual con la constante de Fermi, $G_F/\sqrt2 = g^2/(8m_W^2)$. Con $g^2 = 4\pi\alpha/\sin^2\theta_W
\approx 0{,}425$ y $m_W = 80{,}369$ GeV sale $G_F \approx 1{,}16\times10^{-5}$ GeV$^{-2}$, un 0,3 % por
debajo de lo medido. El alcance es la longitud de Compton del $W$,
$\hbar/(m_Wc) \approx 2{,}5\times10^{-18}$ m. La debilidad de la fuerza débil no está en $g$ ($\alpha_W \approx 1/30$
es mayor que $\alpha$) sino en el propagador, suprimido por $1/m_W^2$: hacia los 100 GeV es tan intensa
como la electromagnética. Además es la única que cambia el sabor, de modo que toda desintegración de
un quark o leptón pesado en otro ligero es débil y, a baja energía, lenta: el neutrón vive 878 s, una
eternidad para la física nuclear.

**Unificación electrodébil.** Los bosones $W^3$ y $B$ se mezclan con el ángulo de Weinberg, y a nivel de
árbol $\cos\theta_W = m_W/m_Z$, de modo que $\sin^2\theta_W = 1 - m_W^2/m_Z^2 = 0{,}2232$. Las
correcciones radiativas dependen de $m_t^2$, y por eso LEP predijo una masa del top de unos 170–180 GeV
antes de que se produjera el primer top en el Tevatrón en 1995.

## El Higgs: de dónde viene la masa (y de dónde no)

Un término de masa para el $W$ o para el electrón rompe la simetría de gauge. La salida es la ruptura
espontánea. Se añade un doblete escalar con el potencial

$$
V(\Phi) = -\mu^2\,\Phi^\dagger\Phi + \lambda(\Phi^\dagger\Phi)^2,
$$

cuyo mínimo no está en $\Phi = 0$ sino en $|\Phi|^2 = v^2/2$. El universo elige un punto de esa
circunferencia, y la teoría rompe la simetría electrodébil. El valor esperado en el vacío es
$v = (\sqrt2\,G_F)^{-1/2} = 246{,}22$ GeV, y se mide en la desintegración del muón, sin producir ningún
Higgs. De los cuatro grados de libertad del doblete, tres son bosones de Goldstone que se «comen» $W^\pm$ y $Z$
(sus polarizaciones longitudinales) y uno es el bosón de Higgs. Las masas salen de los términos
cinéticos:

$$
m_W = \frac{gv}{2}, \qquad m_Z = \frac{\sqrt{g^2+g'^2}\,v}{2} = \frac{m_W}{\cos\theta_W}, \qquad m_H = \sqrt{2\lambda}\,v .
$$

Con $g = 0{,}652$ se obtiene $m_W \approx 80{,}2$ GeV a nivel de árbol, y con $m_H = 125{,}20$ GeV,
$\lambda = m_H^2/2v^2 = 0{,}129$. Los fermiones obtienen masa por otro camino: el acoplamiento de Yukawa
$-y_f\,\bar L\,\Phi\,f_R$ es invariante, y al sustituir el valor en el vacío da una masa
$m_f = y_f v/\sqrt2$ y un acoplamiento al bosón de Higgs *proporcional a la masa*, $m_f/v$. Esa
proporcionalidad es la predicción central, y es lo que han comprobado ATLAS y CMS en más de tres órdenes
de magnitud, del muón al top[^higgs-map].

Pero conviene desmontar un error de divulgación: **el Higgs no da la masa de la materia ordinaria**.
Un protón es $uud$, y las masas de $u$ y $d$ suman $2\times2{,}16 + 4{,}70 = 9{,}02$ MeV, el 1 % de los
$938{,}272$ MeV del protón. El resto es la energía de los campos de color y de los quarks confinados en
unos 0,84 fm: es $E=mc^2$ aplicada a la cromodinámica, con una escala propia, $\Lambda_\text{QCD}$,
generada por la libertad asintótica. Cálculos en retículo reproducen el espectro de hadrones ligeros
con errores de pocos por ciento[^bmw]. Si $v$ fuera cero, casi toda la masa de los hadrones seguiría
ahí.

Lo que sí depende del Higgs es la *diferencia* entre ellos. El neutrón pesa $1{,}293$ MeV más que el
protón: los quarks aportan unos $2{,}5$ MeV ($m_d - m_u$) y la energía electrostática del protón resta
cerca de 1 MeV. Como esa diferencia es mayor que $m_e = 0{,}511$ MeV, el neutrón libre se desintegra
($Q = 0{,}782$ MeV), y como es pequeña, los núcleos estables existen. Si fuera menor que $0{,}511$ MeV,
el hidrógeno decaería por captura electrónica.

La ligereza del pion tiene explicación: si $m_u$ y $m_d$ fueran cero, la QCD tendría una simetría quiral
que el vacío rompe espontáneamente (como el vacío del Higgs rompe la electrodébil), y los piones serían
bosones de Goldstone sin masa. Con masas pequeñas pero no nulas son *pseudo*-Goldstone, y su masa es
la que dicta el alcance de la fuerza nuclear: $\hbar/(m_\pi c) = 197{,}327/139{,}570 = 1{,}41$ fm, el
alcance de uno a dos femtómetros que motivó a Yukawa en 1935. Esa historia está en [la otra
entrada](../la-interaccion-de-yukawa/).

## Mezcla de sabores y violación de CP

Los acoplamientos de Yukawa son matrices $3\times3$, y al diagonalizarlas, los quarks que tienen masa
bien definida no coinciden con los que forman dobletes bajo la interacción débil. El desajuste es la
matriz de Cabibbo–Kobayashi–Maskawa, que aparece en cada vértice de corriente cargada. Una matriz
unitaria $N\times N$ tiene $(N-1)(N-2)/2$ fases físicas: con dos generaciones, ninguna; con tres, una.
Para que el modelo estándar viole CP hacen falta al menos tres generaciones, y Kobayashi y Maskawa lo
vieron en 1973, antes de que se hubiera observado el quark $b$.

En la parametrización de Wolfenstein, con $\lambda = \sin\theta_C \approx 0{,}225$,

$$
V \approx \begin{pmatrix} 1-\lambda^2/2 & \lambda & A\lambda^3(\rho - i\eta) \\ -\lambda & 1-\lambda^2/2 & A\lambda^2 \\ A\lambda^3(1-\rho-i\eta) & -A\lambda^2 & 1 \end{pmatrix},
$$

con $A \approx 0{,}83$, $\bar\rho \approx 0{,}16$ y $\bar\eta \approx 0{,}35$. Que $\eta \neq 0$ es lo que viola
CP. La unitaridad impone relaciones como
$V_{ud}V_{ub}^* + V_{cd}V_{cb}^* + V_{td}V_{tb}^* = 0$, tres números complejos que suman cero y por tanto
forman un triángulo.

<figure class="diagrama">
<svg viewBox="0 0 640 250" role="img" aria-labelledby="d-tri-t"><title id="d-tri-t">Triángulo de unitaridad de la matriz CKM</title><path d="M80 210 L560 210 L156.3 43.0 Z" class="caja-acento"/><circle cx="80.0" cy="210.0" r="4" class="relleno-acento"/><circle cx="560.0" cy="210.0" r="4" class="relleno-acento"/><circle cx="156.3" cy="43.0" r="4" class="relleno-acento"/><text x="72" y="228" class="t-tenue t-fin">(0, 0)</text><text x="568" y="228" class="t-tenue">(1, 0)</text><text x="148.3" y="37.0" class="t-tenue t-fin">(ρ̄, η̄) ≈ (0,16; 0,35)</text><text x="114" y="202" class="t-titulo">γ ≈ 66°</text><text x="522" y="202" class="t-titulo t-fin">β ≈ 22,5°</text><text x="170.3" y="65.0" class="t-titulo">α ≈ 92°</text></svg>
<figcaption>Triángulo de unitaridad con el vértice en el ajuste global. Los ángulos β y γ se miden por separado en desintegraciones de mesones B; α = 180° − β − γ. La mitad del invariante de Jarlskog, J ≈ 3,1 × 10⁻⁵, es el área del triángulo sin normalizar y mide cuánta violación de CP hay en el sector de quarks.</figcaption>
</figure>

La violación de CP se observó en 1964 en kaones neutros, y en los mesones $B$ en 2001 (BaBar y Belle). El
último paso es de 2025: LHCb observó por primera vez violación de CP en la desintegración de *bariones*,
en $\Lambda_b^0 \to pK^-\pi^+\pi^-$, con una asimetría de unos 2,5 % y $5{,}2\sigma$[^lhcb]. Encaja con el
modelo estándar, y no por ello es menos interesante, porque todo lo anterior era en mesones.

Hay un problema que no encaja. Sakharov explicó en 1967 que, para que un universo simétrico acabe con un
exceso de materia, hacen falta violación de CP, violación del número bariónico y salida del equilibrio.
El exceso observado es $\eta = n_B/n_\gamma \approx 6{,}1\times10^{-10}$: por cada mil millones de pares
que se aniquilaron, sobrevivió un protón. El modelo estándar cumple las tres condiciones sobre el papel,
pero falla por muchos órdenes de magnitud: $J$ es demasiado pequeña y con $m_H = 125$ GeV la transición
electrodébil es un cruce suave, no una transición de primer orden. El modelo no explica por qué hay
materia.

## Los acoplamientos que corren

Las constantes de acoplamiento dependen de la escala. A un lazo, y con la normalización de gran
unificación para la hipercarga,

$$
\frac{d\alpha_i^{-1}}{d\ln\mu} = -\frac{b_i}{2\pi},
\qquad (b_1, b_2, b_3) = \left(\tfrac{41}{10},\,-\tfrac{19}{6},\,-7\right).
$$

Cada $\alpha_i^{-1}$ es una recta en $\ln\mu$. Con los valores medidos en la masa del $Z$,
$\alpha_1^{-1} = 59{,}0$, $\alpha_2^{-1} = 29{,}6$ y $\alpha_3^{-1} = 8{,}5$, se cruzan de dos en dos a
$10^{13}$ GeV ($\alpha_1 = \alpha_2$), $2\times10^{14}$ GeV ($\alpha_1 = \alpha_3$) y $10^{17}$ GeV
($\alpha_2 = \alpha_3$). No hay un punto común, pero la dispersión es de pocos órdenes de magnitud
partiendo de valores que difieren en un factor siete.

<figure class="diagrama">
<svg viewBox="0 0 700 330" role="img" aria-labelledby="d-run-t"><title id="d-run-t">Evolución de los tres acoplamientos de gauge</title><path d="M70.0 10 V290" class="rejilla"/><text x="70.0" y="308" class="t-tenue t-medio">2</text><path d="M194.7 10 V290" class="rejilla"/><text x="194.7" y="308" class="t-tenue t-medio">6</text><path d="M319.4 10 V290" class="rejilla"/><text x="319.4" y="308" class="t-tenue t-medio">10</text><path d="M444.1 10 V290" class="rejilla"/><text x="444.1" y="308" class="t-tenue t-medio">14</text><path d="M568.8 10 V290" class="rejilla"/><text x="568.8" y="308" class="t-tenue t-medio">18</text><path d="M70 290 H610" class="rejilla"/><text x="62" y="294" class="t-tenue t-fin">0</text><path d="M70 210 H610" class="rejilla"/><text x="62" y="214" class="t-tenue t-fin">20</text><path d="M70 130 H610" class="rejilla"/><text x="62" y="134" class="t-tenue t-fin">40</text><path d="M70 50 H610" class="rejilla"/><text x="62" y="54" class="t-tenue t-fin">60</text><text x="340" y="326" class="t-medio">log₁₀(μ / GeV)</text><path d="M68.8 54.0 L600.0 156.4" class="linea"/><path d="M101.2 60.3 L600.0 215.0" class="linea discontinua"/><text x="608.0" y="160.4" class="t-titulo">α₁⁻¹</text><path d="M68.8 171.6 L600.0 92.5" class="linea" style="stroke-dasharray:1 3"/><path d="M101.2 166.8 L600.0 190.2" class="linea discontinua"/><text x="608.0" y="104.5" class="t-titulo">α₂⁻¹</text><path d="M68.8 256.0 L600.0 81.2" class="linea-acento"/><path d="M101.2 245.3 L600.0 175.0" class="linea-acento discontinua"/><text x="608.0" y="77.2" class="t-titulo">α₃⁻¹</text><circle cx="515.8" cy="187.6" r="8" class="linea-acento"/><text x="76.2" y="30" class="t-tenue">línea continua: modelo estándar · discontinua: con supersimetría</text></svg>
<figcaption>Evolución a un lazo de los inversos de los tres acoplamientos. Con las partículas supersimétricas a 1 TeV (línea discontinua), (b₁, b₂, b₃) = (33/5, 1, −3) y las tres rectas coinciden hacia 2 × 10¹⁶ GeV con α⁻¹ ≈ 25.</figcaption>
</figure>

Esa casi coincidencia alimentó la idea de Georgi y Glashow de 1974: que el grupo $G_\text{ME}$ sea el
residuo de un grupo mayor, $\mathrm{SU}(5)$. Los quince campos levógiros de una generación caben ahí en dos
representaciones, $\bar{\mathbf5} + \mathbf{10}$, y de ello sale la cuantización de la carga. El modelo
mínimo predice la desintegración del protón en $e^+\pi^0$ con una vida de unos $10^{31}$ años, y
Super-Kamiokande exige más de $2{,}4\times10^{34}$ años, así que está descartado. Las versiones
supersimétricas desplazan la escala y alargan la vida del protón. Que el LHC no haya visto ninguna
partícula supersimétrica debilita ese argumento, aunque no lo elimina.

## Lo que ha cambiado en 2025

Cinco resultados que cambian el estado de la cuestión, todos con referencia en el documento:

1. **El momento magnético del muón** ya no es una anomalía. La colaboración de Fermilab dio en junio
   su resultado final, $a_\mu = 116\,592\,0705(148)\times10^{-12}$ (127 partes por mil millones). Durante
   años pareció superar en $4{,}2\sigma$ a la predicción teórica de 2020. Pero la contribución hadrónica del
   vacío, que domina la incertidumbre teórica, se ha movido: las medidas de $e^+e^-\to\pi^+\pi^-$ discrepan
   entre sí, y el cálculo en retículo, que no depende de ellas, da un valor mayor. El *White Paper* de
   2025 se basa en el retículo, y con él teoría y experimento coinciden. La anomalía era una teoría
   difícil y no una física nueva, y la discrepancia entre los datos de $e^+e^-$ sigue sin resolverse.
2. **La masa del $W$** vuelve a alinearse con el modelo. CDF midió en 2022 $80\,433{,}5 \pm 9{,}4$ MeV,
   unos siete errores estándar por encima de la predicción. ATLAS ($80\,366{,}5 \pm 15{,}9$) y CMS
   (unos $80\,360 \pm 10$) coinciden con el modelo, y el promedio del PDG, $80\,369{,}2 \pm 13{,}3$ MeV,
   es compatible con él.
3. **Neutrinos**: KATRIN y DESI estrechan la masa por arriba (arriba).
4. **Violación de CP en bariones**, de LHCb (arriba).
5. **El toponio**: el exceso en el umbral de producción de pares top–antitop (arriba).

Y quedan dos tensiones pequeñas y de las que conviene desconfiar: la vida del neutrón (878 s medida con
botellas de neutrones ultrafríos, unos 888 s con haces, casi 4σ de diferencia sin explicación) y el
déficit de unos 0,15 % en la unitaridad de la primera fila de la matriz CKM (la «anomalía del ángulo de
Cabibbo»). Las dos anomalías de sabor que hace unos años parecían prometedoras, $R_K$ y $R_{K^*}$, se
disiparon en 2022 al corregir LHCb un fondo mal modelado. Una desviación de tres sigmas es sugerente; una
de cinco, con análisis independiente, es un descubrimiento, y entre ambas hay un abismo con muchos
cadáveres.

## Lo que falta

Con las medidas del satélite Planck, el balance de energía del universo es $4{,}9$ % de materia ordinaria,
$26$ % de materia oscura y $68{,}5$ % de energía oscura. Las diecisiete casillas explican la vigésima parte.
Y a eso hay que añadir los problemas internos:

- **Materia oscura**: solo la conocemos por su gravedad (Zwicky 1933, curvas de rotación de Rubin). La
  *WIMP* tiene un «milagro»: con $\langle\sigma v\rangle \approx 3\times10^{-26}$ cm³/s, la escala típica de
  la interacción débil, la abundancia reliquia sale justo como la observada. Ni los detectores de xenón
  ni el LHC han visto nada.
- **Energía oscura**: una constante cosmológica da un valor del vacío unos $10^{120}$ veces menor que
  la estimación ingenua de la teoría cuántica de campos, el peor ajuste fino de la física. DESI sugiere
  desde 2025, con una significación de 2,8 a 4,2σ según las supernovas que se usen, que podría variar con
  el tiempo.
- **Jerarquía**: las correcciones cuánticas a la masa del Higgs son proporcionales al cuadrado del corte
  $\Lambda$. Si $\Lambda$ fuera la masa de Planck habría que cancelarlas a una parte en
  $(m_H/M_\text{Pl})^2 \approx 10^{-34}$. Supersimetría, dimensiones extra y Higgs compuesto son
  respuestas, y por ahora el LHC no las ha encontrado.
- **CP fuerte**: el momento dipolar del neutrón exige $|\theta| < 10^{-10}$ sin razón aparente. La
  solución más popular, el axión, sería de paso materia oscura.
- **Gravedad cuántica**: la relatividad general no es renormalizable. La teoría de cuerdas la resuelve
  a costa de diez dimensiones, unos $10^{500}$ vacíos y ninguna predicción contrastable de momento.

## La aplicación por dentro

Hasta aquí, la física. La segunda mitad del documento (y de esta entrada) usa la aplicación como estudio
de caso. Es una SPA de React con TypeScript y Vite; las esferas del universo 3D se dibujan con
Three.js, las animaciones con Framer Motion y el estado (idioma, vista, estrellas del quiz) vive en un
almacén de Zustand que persiste en el navegador. Los módulos pesados se cargan de forma diferida, y la
interfaz y el contenido están en tres idiomas con i18next, con cuatro espacios de nombres por idioma.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 330" role="img" aria-labelledby="d-app-t"><title id="d-app-t">Arquitectura de la aplicación Partículas elementales</title><defs><marker id="fap" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker></defs><rect x="20" y="40" width="230" height="110" rx="6" class="caja-acento"/><text x="135.0" y="62" class="t-titulo t-medio">Datos físicos (core/)</text><text x="135.0" y="82" class="t-tenue t-medio">particles.ts · 17 fichas tipadas</text><text x="135.0" y="97" class="t-tenue t-medio">interactions.ts · 4 fuerzas</text><text x="135.0" y="112" class="t-tenue t-medio">hadrons.ts · 5 hadrones</text><text x="135.0" y="127" class="t-tenue t-medio">massScale.ts · radio logarítmico</text><rect x="20" y="190" width="230" height="100" rx="6" class="caja"/><text x="135.0" y="212" class="t-titulo t-medio">Textos (i18n/)</text><text x="135.0" y="232" class="t-tenue t-medio">es · en · eu</text><text x="135.0" y="247" class="t-tenue t-medio">interfaz · glosario ·</text><text x="135.0" y="262" class="t-tenue t-medio">descripciones · curiosidades</text><rect x="340" y="40" width="250" height="250" rx="6" class="caja"/><text x="465.0" y="62" class="t-titulo t-medio">Vistas (React 19 + Vite)</text><text x="465.0" y="82" class="t-tenue t-medio">Inicio: cuadrícula 2D / universo 3D</text><text x="465.0" y="97" class="t-tenue t-medio">Ficha de partícula + Feynman</text><text x="465.0" y="112" class="t-tenue t-medio">Comparar (estado en la URL)</text><text x="465.0" y="127" class="t-tenue t-medio">Puzzles: igualdad de multiconjuntos</text><text x="465.0" y="142" class="t-tenue t-medio">Laboratorio: tabla de umbrales</text><text x="465.0" y="157" class="t-tenue t-medio">Quiz: 6 niveles × 12 preguntas</text><text x="465.0" y="172" class="t-tenue t-medio">Glosario: 40 conceptos × 3 niveles</text><rect x="680" y="40" width="220" height="100" rx="6" class="caja"/><text x="790.0" y="62" class="t-titulo t-medio">Carga diferida</text><text x="790.0" y="82" class="t-tenue t-medio">Teoría · Simulaciones · Quiz</text><text x="790.0" y="97" class="t-tenue t-medio">Laboratorio · Glosario</text><text x="790.0" y="112" class="t-tenue t-medio">Universo 3D (Three.js)</text><rect x="680" y="190" width="220" height="100" rx="6" class="caja"/><text x="790.0" y="212" class="t-titulo t-medio">Estado (Zustand)</text><text x="790.0" y="232" class="t-tenue t-medio">idioma · vista 2D/3D</text><text x="790.0" y="247" class="t-tenue t-medio">estrellas del quiz</text><text x="790.0" y="262" class="t-tenue t-medio">persistido en localStorage</text><path d="M250 95 H338" class="linea" marker-end="url(#fap)"/><path d="M250 240 H338" class="linea" marker-end="url(#fap)"/><path d="M592 90 H678" class="linea" marker-end="url(#fap)"/><path d="M592 225 H678" class="linea" marker-end="url(#fap)"/><path d="M678 255 H592" class="linea" marker-end="url(#fap)"/></svg>
<figcaption>Arquitectura de la aplicación. Los datos físicos están en tablas tipadas y separados de los textos, que se enlazan por identificador: corregir una cifra es un cambio en un solo lugar, sea cual sea el idioma.</figcaption>
</figure>

**El modelo de datos** es una tabla de diecisiete objetos con masa, carga, espín, color, interacciones,
antipartícula y posición en la cuadrícula; otra con las cuatro interacciones y su mediador; y otra con
los cinco hadrones del rompecabezas (protón, neutrón y los tres piones). La comprobación de una
respuesta compara *multiconjuntos* y no listas, porque el orden de los quarks no importa: cuenta las
apariciones de cada par (partícula, es antipartícula) en cada lado y exige que sean iguales.

**La escala de masas** es un problema de dibujo. Entre un neutrino (1 eV, el mínimo que admite la escala de
la aplicación) y el top hay once órdenes de magnitud, y hay que dibujarlos en una pantalla. El radio de cada esfera es

$$
r(m) = r_\text{min} + \tau(m)\,(r_\text{max} - r_\text{min}),
\qquad \tau(m) = \operatorname{clamp}\!\left(\frac{\log_{10}(m/m_0)}{\log_{10}(m_t/m_0)},\,0,\,1\right),
$$

con $m_0 = 1$ eV, $m_t$ la masa del top, $r_\text{min} = 0{,}28$ y $r_\text{max} = 0{,}95$. El electrón sale
con $r = 0{,}62$, el $W$ con $0{,}93$ y el top con $0{,}95$. Es una convención de visualización: los
cocientes de radio son de 3 mientras los de masa son de $10^{11}$, y los quarks y leptones, hasta donde se
sabe, no tienen tamaño.

**Las simulaciones** son animaciones SVG, no cálculos. Algunas son fieles (la creación de pares cerca de un
núcleo que absorbe el retroceso, la aniquilación en dos fotones de 511 keV, la cadena protón–protón del
Sol con sus 26,73 MeV por helio-4) y otras simplifican: la doble rendija usa una envolvente gaussiana en
vez de la $\mathrm{sinc}^2$ de unas rendijas finitas, y la producción del Higgs dibuja la fusión de gluones
sin el lazo de top que la hace posible.

### La auditoría

Comparé `src/core/particles.ts` con el PDG 2025 y revisé las simulaciones y el laboratorio. Esto es lo que
encontré, de menor a mayor importancia, y lo que he cambiado:

| Qué | Qué pasaba | Cómo es ahora |
|---|---|---|
| Masas de $d$, $s$, $c$, $b$, $t$, $\tau$, $Z$, $H$ | Valores de ediciones anteriores del PDG (por ejemplo, top 172,69 GeV, Higgs 125,25 GeV) | $172{,}56$ y $125{,}20$ GeV, etc. Cambio de un número, sin consecuencia didáctica |
| $W$ | Carga $+1$ y se declaraba su propia antipartícula | Su antipartícula es el $W^-$ |
| $\pi^0$ en el rompecabezas | Solo valía $u\bar u$ (la app ya lo avisaba como «estado simplificado») | Vale $u\bar u$ o $d\bar d$, porque el estado real es $(u\bar u - d\bar d)/\sqrt2$ |
| Umbral de $t\bar t$ en el laboratorio | 175 GeV (una masa de top) | 350 GeV, por encima de $2m_t \approx 345$ GeV |
| Diagrama de Feynman de la ficha | Genérico: $f\bar f \to \text{mediador} \to f\bar f$ con la primera fuerza de la lista. Para el electrón o los neutrinos salía un $W^\pm$, que no puede mediar una aniquilación $e^+e^-$ (no conserva la carga) | Fotón para los leptones cargados, $Z^0$ para los neutrinos, gluón para los quarks; los bosones muestran su desintegración en dos fermiones |
| **Masas de los neutrinos** | $2{,}2$ eV, $0{,}17$ MeV y $18{,}2$ MeV | Eran *cotas superiores* de épocas anteriores, no masas. Ahora la ficha muestra «$< 4{,}5\times10^{-7}$ MeV» (KATRIN, 0,45 eV), marcada como cota |

La última fila era la que más me molestaba. Las tres cifras que mostraba la aplicación como «masa» de cada
neutrino eran límites directos antiguos, y los de $\nu_\mu$ y $\nu_\tau$ estaban a casi seis y casi ocho órdenes de
magnitud de la cota actual. Con mi fórmula de radios, esos dos neutrinos salían con esferas de radio $0{,}59$
y $0{,}71$, no de $0{,}28$–$0{,}30$ como el electrónico: quien mirara el universo 3D veía dos neutrinos
enormes que no existen.

Los seis puntos están corregidos en el [repositorio de la aplicación](https://github.com/vthot4/particulas-elementales),
con pruebas nuevas que fijan cada cambio. Cada uno era un cambio de pocas líneas, y el hecho de que fuera así
es, creo, el mejor argumento a favor de separar los datos de la presentación.

## Lo que me llevo

**La primera idea** es que las afirmaciones de divulgación se pueden comprobar. «El protón pesa cien veces
más que sus quarks» es $938{,}272/9{,}02$. «La fuerza débil tiene un alcance de $10^{-18}$ m» es
$\hbar c/m_Wc^2$. Cuando una frase no sale de una cuenta de una línea, suele ser porque esconde algo
interesante.

**La segunda** es que lo mejor del modelo estándar no es que acierte sino que predice: de los doce
fermiones y cuatro bosones fundamentales, la mayoría se postularon antes de verse (el positrón con cuatro
años de ventaja, el neutrino con veintiséis, el top con veintidós, el Higgs con cuarenta y ocho).

**La tercera** es que hay dos tipos de «no lo sabemos». Unos son huecos del modelo, como la masa de
los neutrinos o la materia oscura, y los otros son tensiones que pueden ser un efecto sistemático, como la
masa del $W$ de CDF o la anomalía del muón, y que han ido desapareciendo. De 2025 me quedo con esa
lección de cautela.

**Y la cuarta**, la más personal: revisar mis propios datos fue incómodo y útil. Casi todo lo que encontré
se ve en cuanto pones la tabla del PDG al lado de la tuya, y no se ve antes.

## Bibliografía

- S. Navas *et al.* (Particle Data Group), «Review of Particle Physics», *Phys. Rev. D*, 110, 030001 (2024) y actualización de 2025. [pdg.lbl.gov](https://pdg.lbl.gov).
- S. L. Glashow, «Partial-symmetries of weak interactions», *Nucl. Phys.*, 22, 579 (1961); S. Weinberg, «A Model of Leptons», *Phys. Rev. Lett.*, 19, 1264 (1967); A. Salam, en *Elementary Particle Theory* (Nobel Symposium 8), 367 (1968).
- F. Englert y R. Brout, *Phys. Rev. Lett.*, 13, 321 (1964); P. W. Higgs, *Phys. Rev. Lett.*, 13, 508 (1964); G. S. Guralnik, C. R. Hagen y T. W. B. Kibble, *Phys. Rev. Lett.*, 13, 585 (1964).
- ATLAS Collaboration, *Phys. Lett. B*, 716, 1 (2012); CMS Collaboration, *Phys. Lett. B*, 716, 30 (2012).
- M. Kobayashi y T. Maskawa, «CP-Violation in the Renormalizable Theory of Weak Interaction», *Prog. Theor. Phys.*, 49, 652 (1973).
- LHCb Collaboration, «Observation of charge–parity symmetry breaking in baryon decays», *Nature*, 643, 1223 (2025).
- Muon $g-2$ Collaboration, «Measurement of the Positive Muon Anomalous Magnetic Moment to 127 ppb», *Phys. Rev. Lett.* (2025), [arXiv:2506.03069](https://arxiv.org/abs/2506.03069); R. Aliberti *et al.*, «The anomalous magnetic moment of the muon in the Standard Model: an update», *Phys. Rep.*, 1143, 1 (2025), [arXiv:2505.21476](https://arxiv.org/abs/2505.21476).
- KATRIN Collaboration, «Direct neutrino-mass measurement based on 259 days of KATRIN data», *Science*, 388, 180 (2025), [arXiv:2406.13516](https://arxiv.org/abs/2406.13516).
- DESI Collaboration, «Constraints on neutrino physics from DESI DR2 BAO and DR1 full shape», *Phys. Rev. D*, 112, 083513 (2025), [doi:10.1103/w9pk-xsk7](https://doi.org/10.1103/w9pk-xsk7).
- CMS Collaboration, «Observation of a pseudoscalar excess at the top quark pair production threshold», *Rep. Prog. Phys.*, 88, 087801 (2025), [arXiv:2503.22382](https://arxiv.org/abs/2503.22382).
- CMS Collaboration, «High-precision measurement of the W boson mass with the CMS experiment», *Nature*, 652, 321 (2026), [arXiv:2412.13872](https://arxiv.org/abs/2412.13872); ATLAS Collaboration, *Eur. Phys. J. C*, 84, 1309 (2024), [arXiv:2403.15085](https://arxiv.org/abs/2403.15085).
- Planck Collaboration, «Planck 2018 results. VI. Cosmological parameters», *Astron. Astrophys.*, 641, A6 (2020).
- I. Esteban *et al.*, «The fate of hints: updated global analysis of three-flavor neutrino oscillations», *JHEP*, 09 (2020) 178, [arXiv:2007.14792](https://arxiv.org/abs/2007.14792).
- S. Dürr *et al.*, «*Ab initio* determination of light hadron masses», *Science*, 322, 1224 (2008).
- D. Griffiths, *Introduction to Elementary Particles*, 2.ª ed., Wiley-VCH (2008); M. D. Schwartz, *Quantum Field Theory and the Standard Model*, Cambridge University Press (2014).
- V. Martínez Bahillo, [*Partículas elementales*](https://particulaselementales.netlify.app/), aplicación web (2026), y [*La interacción de Yukawa*](../la-interaccion-de-yukawa/), *Diario de un aprendiz* (2026).

[^pdg]: S. Navas *et al.* (Particle Data Group), *Phys. Rev. D* 110, 030001 (2024) y actualización de 2025. Las masas de $u$, $d$ y $s$ están en el esquema $\overline{\mathrm{MS}}$ a 2 GeV, las de $c$ y $b$ en $\overline{\mathrm{MS}}$ a su propia masa y la del top es la medida directa. Para un quark, «la masa» depende de cómo se defina.

[^planck]: Planck 2018: $\Omega_b h^2 = 0{,}0224$, $\Omega_c h^2 = 0{,}120$, $\Omega_\Lambda \approx 0{,}685$. Es decir, un 4,9 % de materia ordinaria, un 26 % de materia oscura y un 68,5 % de energía oscura.

[^noether]: Es el teorema de Noether (1918): a cada simetría continua le corresponde una cantidad conservada. Aquí, la simetría de fase del campo del electrón y la conservación de la carga eléctrica.

[^toponio]: El exceso lo observó primero CMS, con un aspecto pseudoescalar, y ATLAS lo ha corroborado. Se interpreta como un estado casi ligado de un top y un antitop que alcanza a formarse un instante, justo en el umbral, antes de desintegrarse.

[^katrin]: Es una cota a la masa efectiva del antineutrino electrónico, que es una combinación de los tres autoestados de masa. DESI acota la suma de las tres masas, y los dos números no son directamente comparables.

[^higgs-map]: ATLAS y CMS publicaron en 2022, diez años después del descubrimiento, sendos mapas de los acoplamientos del Higgs (*Nature*, 607, 52 y 60). La intensidad de señal combinada del PDG 2025 es $1{,}03 \pm 0{,}04$ respecto a la predicción del modelo estándar.

[^bmw]: Con la técnica del retículo, que resuelve numéricamente las ecuaciones de la QCD en una red de espacio-tiempo discreto. El cálculo de Dürr y colaboradores, de 2008, fue el primero que reprodujo el espectro de hadrones ligeros partiendo solo de las masas de los quarks y de un acoplamiento.

[^lhcb]: La asimetría es la diferencia entre la tasa de desintegración de $\Lambda_b^0$ y la de su antipartícula. Hasta entonces la violación de CP solo se había observado en mesones (kaones, mesones $B$ y $D$).
