---
titulo: La interacción de Yukawa
resumen: En 1934, un físico japonés de veintisiete años se preguntó por qué la fuerza que mantiene unido el núcleo atómico se apaga a tan poca distancia, y de la respuesta dedujo una partícula que nadie había visto. Una historia de piones, muones confundidos y una fórmula que acabó apareciendo en el corazón del modelo estándar.
fecha: 2026-12-03
categoria: ciencia
etiquetas: [física, física nuclear, partículas, Yukawa, historia de la ciencia]
---

Un núcleo de hierro tiene veintiséis protones apretados en un espacio de unas pocas billonésimas de
milímetro. Todos tienen carga positiva y, a esa distancia, se repelen con una fuerza enorme: si solo
existiera la electricidad, el núcleo saltaría en pedazos al instante. La gravedad no puede salvarlo,
porque entre dos protones es unas 10³⁶ veces más débil que la repulsión eléctrica. Tiene que haber
algo más. Algo muy fuerte, que no se note fuera del núcleo y que trate igual a protones y neutrones.

A principios de los años treinta nadie sabía qué era ese algo. En 1934, Hideki Yukawa, un físico de
veintisiete años que daba clase en Osaka, propuso una respuesta que tenía una consecuencia insólita:
para que funcionara, tenía que existir una partícula nueva, unas doscientas veces más pesada que el
electrón. Nadie la había visto. Trece años después apareció en unas placas fotográficas expuestas a
los rayos cósmicos en lo alto de los Pirineos.

Esta entrada cuenta esa idea, por qué funciona y por qué, casi un siglo después, el nombre de Yukawa
sigue apareciendo en lugares que él no pudo imaginar: en el mecanismo que da masa al electrón y en la
búsqueda de una quinta fuerza.

**El documento completo** está aquí: [*La interacción de Yukawa: del alcance de la fuerza nuclear a la masa de
los fermiones*](../../papers/yukawa.pdf) (PDF, 9 páginas, en español, en formato IEEE). Es un borrador sin
revisión, escrito con el único objetivo de aprender sobre el tema, así que puede contener errores. Explica la
interacción de Yukawa desde cero, con las deducciones paso a paso que aquí solo se resumen.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 172" role="img" aria-labelledby="d-crono-yuk-t"><title id="d-crono-yuk-t">De la idea de Yukawa al bosón de Higgs</title><path d="M30 95 H890" class="linea"/><circle cx="60" cy="95" r="5" class="relleno-tenue"/><path d="M60 68 V89" class="rejilla"/><text x="60" y="30" class="t-tenue t-medio">1932</text><text x="60" y="47" class="t-titulo t-medio">Chadwick</text><text x="60" y="62" class="t-tenue t-medio">el neutrón</text><circle cx="174" cy="95" r="5" class="relleno-acento"/><path d="M174 101 V116" class="rejilla"/><text x="174" y="128" class="t-tenue t-medio">1935</text><text x="174" y="145" class="t-titulo t-medio t-acento">Yukawa</text><text x="174" y="160" class="t-tenue t-medio">el mesón</text><circle cx="288" cy="95" r="5" class="relleno-tenue"/><path d="M288 68 V89" class="rejilla"/><text x="288" y="30" class="t-tenue t-medio">1937</text><text x="288" y="47" class="t-titulo t-medio">Anderson</text><text x="288" y="62" class="t-tenue t-medio">un candidato</text><circle cx="402" cy="95" r="5" class="relleno-tenue"/><path d="M402 101 V116" class="rejilla"/><text x="402" y="128" class="t-tenue t-medio">1947</text><text x="402" y="145" class="t-titulo t-medio">Conversi</text><text x="402" y="160" class="t-tenue t-medio">no era ese</text><circle cx="516" cy="95" r="5" class="relleno-tenue"/><path d="M516 68 V89" class="rejilla"/><text x="516" y="30" class="t-tenue t-medio">1947</text><text x="516" y="47" class="t-titulo t-medio">Powell</text><text x="516" y="62" class="t-tenue t-medio">el pion</text><circle cx="630" cy="95" r="5" class="relleno-tenue"/><path d="M630 101 V116" class="rejilla"/><text x="630" y="128" class="t-tenue t-medio">1949</text><text x="630" y="145" class="t-titulo t-medio">Nobel</text><text x="630" y="160" class="t-tenue t-medio">a Yukawa</text><circle cx="744" cy="95" r="5" class="relleno-tenue"/><path d="M744 68 V89" class="rejilla"/><text x="744" y="30" class="t-tenue t-medio">2012</text><text x="744" y="47" class="t-titulo t-medio">CERN</text><text x="744" y="62" class="t-tenue t-medio">el Higgs</text><circle cx="858" cy="95" r="5" class="relleno-tenue"/><path d="M858 101 V116" class="rejilla"/><text x="858" y="128" class="t-tenue t-medio">2018</text><text x="858" y="145" class="t-titulo t-medio">ATLAS, CMS</text><text x="858" y="160" class="t-tenue t-medio">Yukawa del top</text></svg>
<figcaption>De la pregunta por el núcleo al bosón de Higgs. La escala no es proporcional: solo indica el orden.</figcaption>
</figure>

## El problema: un pegamento de alcance corto

En 1932, James Chadwick descubrió el neutrón y, por fin, el núcleo tuvo sentido como recuento: un
núcleo de helio son dos protones y dos neutrones. Pero quedaba la pregunta de qué los mantiene juntos.
Los experimentos de dispersión, en los que se lanzan partículas contra núcleos para ver cómo rebotan,
dibujaban una fuerza con dos rasgos muy raros:

- **Es mucho más intensa que la eléctrica**, lo bastante como para vencer la repulsión entre protones.
- **Se apaga de golpe.** A más de un par de femtómetros (un femtómetro, 1 fm, es 10⁻¹⁵ metros, más o
  menos el tamaño de un protón) es como si no existiera. Por eso no la notamos en la vida diaria, ni
  siquiera a escala de átomos.

Las dos fuerzas que se conocían entonces no se parecen en nada a esto. La gravedad y el
electromagnetismo tienen alcance infinito: se debilitan con la distancia, pero nunca del todo. Su
intensidad cae como $1/r^2$, y su energía potencial como $1/r$. Doblar la distancia reduce la energía a
la mitad; multiplicarla por mil, a la milésima. Pero nunca llega a cero. La fuerza nuclear, en cambio,
se comportaba como una cuerda corta: muy tensa mientras la tienes en la mano y nada en absoluto en
cuanto la sueltas.

## La idea: una fuerza es algo que se intercambia

En la física cuántica de los años treinta ya circulaba una idea que hoy es el corazón de toda la
física de partículas: dos cargas no se atraen o repelen por acción a distancia, sino porque
intercambian algo. En la electrodinámica cuántica, ese algo es el fotón, la partícula de la luz. Dos
electrones se repelen porque uno emite un fotón y el otro lo absorbe[^intercambio].

El primero en aplicar la idea al núcleo fue Heisenberg, en 1932, pocos meses después del
descubrimiento del neutrón. Se inspiró en la molécula de hidrógeno, cuyos dos átomos se mantienen
unidos porque intercambian sus electrones, e imaginó algo parecido entre un protón y un neutrón, con
un electrón que saltaba de uno a otro. En Osaka, a un estudiante de doctorado de veinticinco años le
encargaron traducir ese trabajo al japonés. Era Yukawa, y ya no soltó el tema[^unturbe].

El problema era qué se intercambiaba, porque los electrones dentro del núcleo daban todo tipo de
problemas. A principios de 1934, recién salida la teoría de Fermi de la desintegración beta,
Heisenberg y el propio Fermi probaron con un par formado por un electrón y un neutrino, las partículas
que salen en esa desintegración. Igor Tamm y Dmitri Ivanenko hicieron la cuenta con detalle y la
publicaron. Salió mal: la fuerza resultante era muchísimo más débil de lo necesario.

La teoría de Fermi le llegó a Yukawa a mediados de 1934. Los físicos europeos intentaban arreglarla
añadiéndole términos. Yukawa dio la vuelta al problema. En lugar de buscar entre las partículas
conocidas una que sirviera,
se preguntó *qué propiedades tendría que tener* la partícula intercambiada para producir una fuerza de
alcance corto. Y vio que la clave era la masa.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 300" role="img" aria-labelledby="d-inter-t"><title id="d-inter-t">Una fuerza como intercambio de una partícula</title><defs><marker id="fyi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="punta"/></marker></defs><text x="20" y="22" class="t-seccion">El intercambio</text><path d="M180 270 V40" class="linea" style="stroke-width:2" marker-end="url(#fyi)"/><path d="M400 270 V40" class="linea" style="stroke-width:2" marker-end="url(#fyi)"/><text x="180" y="290" class="t-titulo t-medio">protón</text><text x="400" y="290" class="t-titulo t-medio">neutrón</text><path d="M180 190 C220 175 240 205 290 160 S360 145 400 120" class="linea-acento discontinua" style="stroke-width:2"/><circle cx="180" cy="190" r="4" class="relleno-acento"/><circle cx="400" cy="120" r="4" class="relleno-acento"/><text x="270" y="140" class="t-titulo t-acento t-medio">pion π+</text><text x="166" y="194" class="t-tenue t-fin">emite</text><text x="414" y="124" class="t-tenue">absorbe</text><text x="166" y="60" class="t-tenue t-fin">ahora es neutrón</text><text x="414" y="60" class="t-tenue">ahora es protón</text><text x="60" y="160" class="t-tenue" transform="rotate(-90 60 160)">tiempo</text><path d="M502 30 V280" class="rejilla"/><text x="510" y="22" class="t-seccion">La cuenta de Yukawa, a ojo</text><rect x="510" y="44" width="380" height="50" rx="6" class="caja"/><text x="530" y="66" class="t-titulo">Crear el pion cuesta energía</text><text x="530" y="83" class="t-tenue">ΔE ≈ m c², la masa del mensajero</text><path d="M700 94 V114" class="linea" marker-end="url(#fyi)"/><rect x="510" y="118" width="380" height="50" rx="6" class="caja"/><text x="530" y="140" class="t-titulo">La incertidumbre la presta poco tiempo</text><text x="530" y="157" class="t-tenue">Δt ≈ ħ / ΔE</text><path d="M700 168 V188" class="linea" marker-end="url(#fyi)"/><rect x="510" y="192" width="380" height="64" rx="6" class="caja-acento"/><text x="530" y="214" class="t-titulo t-acento">Y en ese tiempo no llega lejos</text><text x="530" y="231" class="t-tenue">alcance ≈ c Δt = ħ / (m c)</text><text x="530" y="246" class="t-tenue">1,4 fm  ⇒  m c² ≈ 140 MeV</text></svg>
<figcaption>A la izquierda, el intercambio: el protón emite un pion cargado y se convierte en neutrón; el neutrón lo absorbe y se convierte en protón. A la derecha, el argumento aproximado que relaciona la masa del mensajero con el alcance de la fuerza.</figcaption>
</figure>

El argumento rápido, el que se cuenta en clase, es este. Para que un protón emita una partícula de
masa $m$ hace falta, como mínimo, la energía $E = mc^2$. El protón no la tiene de sobra: si la tuviera,
no podría volver a quedarse como estaba. Pero la mecánica cuántica permite saltarse la conservación de
la energía durante un tiempo muy breve, tanto más breve cuanto mayor es el préstamo. Es el principio
de incertidumbre:

$$
\Delta t \approx \frac{\hbar}{\Delta E} = \frac{\hbar}{m c^2}
$$

Durante ese tiempo prestado, la partícula intercambiada viaja, como mucho, a la velocidad de la luz.
Así que la distancia máxima a la que puede llevar la fuerza es

$$
R \approx c\,\Delta t = \frac{\hbar}{m c}.
$$

La fórmula dice algo precioso: **cuanto más pesado es el mensajero, más corto es el alcance**. El
fotón no tiene masa, así que puede viajar sin límite y la fuerza eléctrica llega hasta el infinito. Un
mensajero con masa tiene que devolver el préstamo pronto y no llega lejos.

Ahora basta con darle la vuelta. Si el alcance de la fuerza nuclear es de unos 1,4 fm, la masa del
mensajero tiene que ser

$$
m c^2 \approx \frac{\hbar c}{R} = \frac{197\ \text{MeV·fm}}{1{,}4\ \text{fm}} \approx 140\ \text{MeV},
$$

unas 270 veces la masa del electrón. Yukawa, con los datos de la época, hizo la cuenta con un alcance
de unos 2 fm y estimó unas 200 masas electrónicas. Una partícula a medio camino entre el electrón y el
protón: por eso acabó llamándose **mesón**, del griego *mésos*, «intermedio».

Hay que decir que este argumento es más una regla mnemotécnica que una deducción: el principio de
incertidumbre entre energía y tiempo no funciona exactamente así. Pero Yukawa no se quedó ahí.

## La fórmula: Coulomb con una exponencial

El trabajo de Yukawa, que expuso en octubre de 1934 en la Universidad de Osaka y el 17 de noviembre en
Tokio, y que se publicó en 1935[^articulo], no usa el argumento del préstamo. Hace algo más sólido: escribe la ecuación de un campo cuyas partículas
tienen masa, igual que las ecuaciones de Maxwell describen un campo cuyas partículas, los fotones, no
la tienen.

Para el campo eléctrico estático alrededor de una carga puntual, la ecuación es la de Poisson, y su
solución es el potencial de Coulomb, que cae como $1/r$. Yukawa añadió un término de masa a esa
ecuación:

$$
\left(\nabla^2 - \frac{1}{\lambda^2}\right)\phi = -g\,\delta^3(\mathbf r),
\qquad \lambda = \frac{\hbar}{m c}.
$$

Si $m = 0$, el término nuevo desaparece y volvemos a Coulomb. Si no, la solución es

$$
\phi(r) = \frac{g}{4\pi}\,\frac{e^{-r/\lambda}}{r},
$$

y la energía potencial entre dos nucleones, separados una distancia $r$, es

$$
V(r) = -\frac{g^2}{4\pi}\,\frac{e^{-r/\lambda}}{r}.
$$

Este es el **potencial de Yukawa**. Es el potencial de Coulomb multiplicado por una exponencial
decreciente. A distancias mucho menores que $\lambda$, la exponencial vale casi 1 y la fuerza se
parece a la eléctrica, solo que mucho más intensa. A distancias mayores que $\lambda$, la exponencial
la mata. El signo menos indica que es atractiva[^signo]. Y la longitud $\lambda$, que en la cuenta
aproximada era el «alcance», aparece aquí con un significado preciso: es la distancia a la que la
fuerza se ha reducido en un factor $e$, unas 2,7 veces, respecto a lo que sería sin la exponencial.

<figure class="diagrama">
<svg viewBox="0 0 640 300" role="img" aria-labelledby="d-pot-t"><title id="d-pot-t">Potencial de Coulomb frente a potencial de Yukawa</title><path d="M60 20 V250 H620" class="linea"/><path d="M170.0 250 V255" class="linea"/><text x="170.0" y="268" class="t-tenue t-medio">1 fm</text><path d="M280.0 250 V255" class="linea"/><text x="280.0" y="268" class="t-tenue t-medio">2 fm</text><path d="M390.0 250 V255" class="linea"/><text x="390.0" y="268" class="t-tenue t-medio">3 fm</text><path d="M500.0 250 V255" class="linea"/><text x="500.0" y="268" class="t-tenue t-medio">4 fm</text><path d="M610.0 250 V255" class="linea"/><text x="610.0" y="268" class="t-tenue t-medio">5 fm</text><path d="M215.1 30 V250" class="rejilla discontinua"/><text x="221.1" y="40" class="t-tenue">λ = 1,4 fm</text><path d="M104.0 30.0 L109.5 54.4 L115.0 74.0 L120.5 90.0 L126.0 103.3 L131.5 114.6 L137.0 124.3 L142.5 132.7 L148.0 140.0 L153.5 146.5 L159.0 152.2 L164.5 157.4 L170.0 162.0 L175.5 166.2 L181.0 170.0 L186.5 173.5 L192.0 176.7 L197.5 179.6 L203.0 182.3 L208.5 184.8 L214.0 187.1 L219.5 189.3 L225.0 191.3 L230.5 193.2 L236.0 195.0 L241.5 196.7 L247.0 198.2 L252.5 199.7 L258.0 201.1 L263.5 202.4 L269.0 203.7 L274.5 204.9 L280.0 206.0 L285.5 207.1 L291.0 208.1 L296.5 209.1 L302.0 210.0 L307.5 210.9 L313.0 211.7 L318.5 212.6 L324.0 213.3 L329.5 214.1 L335.0 214.8 L340.5 215.5 L346.0 216.2 L351.5 216.8 L357.0 217.4 L362.5 218.0 L368.0 218.6 L373.5 219.1 L379.0 219.7 L384.5 220.2 L390.0 220.7 L395.5 221.1 L401.0 221.6 L406.5 222.1 L412.0 222.5 L417.5 222.9 L423.0 223.3 L428.5 223.7 L434.0 224.1 L439.5 224.5 L445.0 224.9 L450.5 225.2 L456.0 225.6 L461.5 225.9 L467.0 226.2 L472.5 226.5 L478.0 226.8 L483.5 227.1 L489.0 227.4 L494.5 227.7 L500.0 228.0 L505.5 228.3 L511.0 228.5 L516.5 228.8 L522.0 229.0 L527.5 229.3 L533.0 229.5 L538.5 229.8 L544.0 230.0 L549.5 230.2 L555.0 230.4 L560.5 230.7 L566.0 230.9 L571.5 231.1 L577.0 231.3 L582.5 231.5 L588.0 231.7 L593.5 231.9 L599.0 232.0 L604.5 232.2 L610.0 232.4" class="linea"/><path d="M104.0 84.3 L109.5 107.9 L115.0 126.5 L120.5 141.7 L126.0 154.2 L131.5 164.6 L137.0 173.5 L142.5 181.1 L148.0 187.6 L153.5 193.3 L159.0 198.4 L164.5 202.8 L170.0 206.7 L175.5 210.2 L181.0 213.3 L186.5 216.1 L192.0 218.7 L197.5 221.0 L203.0 223.1 L208.5 225.0 L214.0 226.7 L219.5 228.3 L225.0 229.8 L230.5 231.1 L236.0 232.3 L241.5 233.5 L247.0 234.5 L252.5 235.5 L258.0 236.4 L263.5 237.2 L269.0 238.0 L274.5 238.7 L280.0 239.3 L285.5 240.0 L291.0 240.5 L296.5 241.1 L302.0 241.6 L307.5 242.1 L313.0 242.5 L318.5 242.9 L324.0 243.3 L329.5 243.7 L335.0 244.0 L340.5 244.3 L346.0 244.6 L351.5 244.9 L357.0 245.2 L362.5 245.4 L368.0 245.7 L373.5 245.9 L379.0 246.1 L384.5 246.3 L390.0 246.5 L395.5 246.7 L401.0 246.9 L406.5 247.0 L412.0 247.2 L417.5 247.3 L423.0 247.4 L428.5 247.6 L434.0 247.7 L439.5 247.8 L445.0 247.9 L450.5 248.0 L456.0 248.1 L461.5 248.2 L467.0 248.3 L472.5 248.4 L478.0 248.4 L483.5 248.5 L489.0 248.6 L494.5 248.6 L500.0 248.7 L505.5 248.8 L511.0 248.8 L516.5 248.9 L522.0 248.9 L527.5 249.0 L533.0 249.0 L538.5 249.1 L544.0 249.1 L549.5 249.2 L555.0 249.2 L560.5 249.2 L566.0 249.3 L571.5 249.3 L577.0 249.3 L582.5 249.4 L588.0 249.4 L593.5 249.4 L599.0 249.4 L604.5 249.5 L610.0 249.5" class="linea-acento" style="stroke-width:2"/><path d="M430 40 H460" class="linea"/><text x="468" y="44" class="t-titulo">Coulomb: 1/r</text><path d="M430 62 H460" class="linea-acento" style="stroke-width:2"/><text x="468" y="66" class="t-titulo t-acento">Yukawa: e<tspan baseline-shift="super" style="font-size:8px">−r/λ</tspan>/r</text><text x="52" y="34" class="t-tenue t-fin">fuerte</text><text x="52" y="250" class="t-tenue t-fin">nula</text><text x="335.0" y="292" class="t-tenue t-medio">distancia entre los dos nucleones</text><circle cx="368.0" cy="245.7" r="3" class="relleno-acento"/><text x="368.0" y="237.7" class="t-acento t-medio">14 %</text><circle cx="555.0" cy="249.2" r="3" class="relleno-acento"/><text x="555.0" y="241.2" class="t-acento t-medio">4 %</text></svg>
<figcaption>Las dos curvas, normalizadas para que coincidan a distancias cortas. Con λ = 1,4 fm, el potencial de Yukawa vale a 2,8 fm solo el 14 % de lo que valdría el de Coulomb, y a 4,5 fm, el 4 %. Un núcleo pesado mide unos 7 fm: los nucleones de un extremo apenas notan a los del otro.</figcaption>
</figure>

Esta última observación explica una propiedad de los núcleos que ya se conocía: la energía que mantiene
unido un núcleo crece más o menos en proporción al número de nucleones, no al número de *parejas* de
nucleones. Si cada nucleón atrajera a todos los demás, como hace la carga eléctrica, la energía
crecería mucho más deprisa. Que no sea así indica que cada nucleón solo siente a sus vecinos
inmediatos. Es lo que pasa con las moléculas de una gota de agua, y por eso el modelo de la gota
líquida funciona tan bien para el núcleo.

Hay un detalle curioso: la forma matemática $e^{-r/\lambda}/r$ ya existía. Peter Debye y Erich Hückel
la habían obtenido en 1923 para la fuerza entre iones en una disolución, donde los iones de signo
contrario que rodean a cada carga la «apantallan» y acortan su alcance. Lo que hizo Yukawa no fue
inventar la curva, sino darle un origen completamente distinto: no un enjambre de cargas que
apantalla, sino la masa de una partícula que nadie había visto.

## La carta de Tomonaga

Lo que no cuenta el artículo de 1935 es que Yukawa tuvo la respuesta delante casi dos años antes, y la
descartó[^unturbe2].

En abril de 1933, en un congreso en Sendai, Yukawa dio una charla sobre los electrones dentro del
núcleo. Ya intuía que el potencial tenía que ser de la forma $A\,e^{-mr}/r$, pero no sabía
justificarlo. Lo más probable es que la sacara de un potencial que Langer y Rosen habían propuesto para
el neutrón en 1931, un año antes de que se descubriera, y que no era más que el de Coulomb apantallado,
reescalado a tamaño nuclear. En sus notas escribió: «En cualquier caso, no podemos justificar la
suposición». Yoshio Nishina, que estaba entre el público, le sugirió que la partícula intercambiada
fuera un bosón, con espín entero, en lugar de un electrón.

En ese mismo congreso, su antiguo compañero de carrera Shin'ichiro Tomonaga, que también acabaría
ganando el Nobel, presentó un ajuste de los datos de la interacción entre protón y neutrón. Una de las
formas que probó era justamente $A\,e^{-mr}/r$, que encajaba muy bien, con un alcance $1/m$ de
1,4 × 10⁻¹³ cm: los mismos 1,4 fm de esta entrada. Después le escribió a Yukawa una larga carta con
los detalles, que no se descubrió en su archivo hasta hace pocos años. En el reverso de una de las
hojas, Yukawa hizo unas cuentas con la longitud de Compton del electrón y vio que, si el mensajero
fuera un electrón, el alcance saldría unas doscientas veces mayor que el medido. Doscientas veces: justo
el factor por el que su mesón acabaría siendo más pesado que el electrón. Y en el reverso del
manuscrito de su charla escribió la ecuación de Klein-Gordon para su electrón bosónico, de la que sale
la relación entre el alcance y la masa, con una anotación al lado: «Error en la conjetura».

Es decir, en 1933 tenía la ecuación, tenía la forma del potencial y tenía el alcance medido. Le faltaba
un paso que hoy parece pequeño: dejar de buscar el mensajero entre las partículas conocidas. Necesitó
año y medio más, y la teoría de Fermi, para darlo. En el artículo de 1935, una nota al pie lo
reconoce: «Estos cálculos fueron hechos previamente, según la teoría de Heisenberg, por Mr. Tomonaga,
a quien el autor debe mucho».

## La partícula que no era

En 1934, proponer una partícula nueva era una apuesta seria. Se conocían el electrón, el protón, el
neutrón, el fotón, el positrón recién descubierto y el neutrino, que solo era una hipótesis. El
artículo de Yukawa, escrito en inglés en una revista japonesa por un completo desconocido, no tuvo
ninguna resonancia fuera de Japón[^stueckelberg].

Hasta que, en 1937, Carl Anderson y Seth Neddermeyer, en Caltech, encontraron en los rayos cósmicos
una partícula con una masa de unas doscientas veces la del electrón. Casi a la vez la vieron Street y
Stevenson en Harvard. Yukawa lo vio enseguida: el 18 de enero de 1937, antes incluso del anuncio
oficial, mandó una nota a *Nature* sugiriendo que esas trazas anómalas podían ser sus cuantos. La
revista la rechazó por especulativa, y en junio Oppenheimer y Serber publicaron una crítica que
tachaba la teoría de artificial. Pero la coincidencia era demasiado buena. Los físicos occidentales se
pusieron por fin a estudiar la teoría, todo el mundo dio por hecho que la nueva partícula era el mesón
de Yukawa, y durante una década se la llamó «mesotrón».

Pero había algo raro. Si esa partícula era la que transmite la fuerza nuclear, tenía que interactuar
violentamente con los núcleos. Y no lo hacía. En 1938, Hans Euler y Heisenberg vieron además que el
mesotrón vivía unas dos millonésimas de segundo, cien veces más de lo que predecía la teoría. En 1947,
Marcello Conversi, Ettore Pancini y Oreste
Piccioni publicaron un experimento, hecho en Roma durante la guerra y en condiciones muy difíciles, que
lo demostraba: los mesotrones negativos, al frenarse en carbono, no eran capturados por los núcleos,
sino que se desintegraban tranquilamente como si los núcleos no estuvieran ahí. Una partícula que
ignora los núcleos no puede ser el pegamento de los núcleos. Ese verano, Bruno Pontecorvo propuso
la interpretación correcta: el mesotrón se comportaba como un electrón pesado.

Era otra cosa: lo que hoy llamamos **muón**, un primo pesado del electrón que no siente la fuerza
fuerte. Nadie lo había pedido ni encajaba en ningún esquema. Isidor Rabi resumió el desconcierto
general con una pregunta que se ha hecho famosa: «¿Y esto quién lo ha encargado?».

El mesón de verdad apareció ese mismo año. Cecil Powell, César Lattes, Giuseppe Occhialini y Hugh
Muirhead, de la Universidad de Bristol, subieron placas de emulsión fotográfica al Pic du Midi, en los
Pirineos, y luego al monte Chacaltaya, en Bolivia, para exponerlas a los rayos cósmicos. Al revelarlas
encontraron trazas de una partícula que se desintegraba produciendo otra: un mesón pesado que se
convertía en el muón. Midieron unas 260 masas electrónicas para el primero y unas 205 para el
segundo. El pesado sí interactuaba fuertemente con los núcleos. Lo llamaron **pion**, o mesón
π[^piones]. Su masa es de unos 140 MeV, justo lo que pide un alcance de 1,4 fm. Los mesotrones que
llegan en tal cantidad desde la atmósfera son muones nacidos de la desintegración en vuelo de esos
piones, que se crean en lo alto, en choques de los rayos cósmicos con los núcleos del aire.

En 1949, Yukawa recibió el premio Nobel de Física, el primero de la historia para un japonés. Powell lo
recibió al año siguiente.

## Lo que el pion no explica

La historia tiene una segunda parte menos redonda. El potencial de Yukawa describe muy bien la fuerza
nuclear a distancias grandes, pero no a las cortas. Cuando dos nucleones se acercan mucho, la fuerza
deja de ser atractiva y se vuelve intensamente repulsiva: los nucleones no se dejan apretar. Y entre
medias aparecen efectos que el intercambio de un solo pion no da.

<figure class="diagrama">
<svg viewBox="0 0 640 300" role="img" aria-labelledby="d-nn-t"><title id="d-nn-t">Forma del potencial entre dos nucleones</title><rect x="70" y="20" width="90.0" height="230" class="caja-fondo"/><rect x="430.0" y="20" width="180.0" height="230" class="caja-acento" style="stroke:none;opacity:.6"/><path d="M70 20 V250" class="linea"/><path d="M70 163.8 H610" class="linea"/><path d="M250.0 163.8 V168.8" class="linea"/><text x="250.0" y="157.8" class="t-tenue t-medio">1 fm</text><path d="M430.0 163.8 V168.8" class="linea"/><text x="430.0" y="157.8" class="t-tenue t-medio">2 fm</text><path d="M610.0 163.8 V168.8" class="linea"/><text x="610.0" y="157.8" class="t-tenue t-medio">3 fm</text><path d="M66 235.6 H70" class="linea"/><text x="62" y="239.6" class="t−tenue t-fin">-100</text><path d="M66 91.9 H70" class="linea"/><text x="62" y="95.9" class="t-tenue t-fin">+100</text><path d="M66 20.0 H70" class="linea"/><text x="62" y="24.0" class="t-tenue t-fin">+200</text><text x="62" y="14" class="t-tenue t-fin">MeV</text><path d="M153.7 26.5 L157.3 51.1 L160.9 72.4 L164.5 90.7 L168.1 106.6 L171.7 120.3 L175.3 132.2 L178.9 142.4 L182.5 151.2 L186.1 158.8 L189.7 165.3 L193.3 170.9 L196.9 175.7 L200.5 179.8 L204.1 183.2 L207.7 186.1 L211.3 188.5 L214.9 190.5 L218.5 192.1 L222.1 193.4 L225.7 194.4 L229.3 195.1 L232.9 195.7 L236.5 196.0 L240.1 196.2 L243.7 196.2 L247.3 196.2 L250.9 196.0 L254.5 195.7 L258.1 195.4 L261.7 194.9 L265.3 194.5 L268.9 193.9 L272.5 193.4 L276.1 192.8 L279.7 192.2 L283.3 191.5 L286.9 190.9 L290.5 190.2 L294.1 189.5 L297.7 188.9 L301.3 188.2 L304.9 187.5 L308.5 186.8 L312.1 186.2 L315.7 185.5 L319.3 184.9 L322.9 184.2 L326.5 183.6 L330.1 183.0 L333.7 182.4 L337.3 181.8 L340.9 181.2 L344.5 180.6 L348.1 180.1 L351.7 179.5 L355.3 179.0 L358.9 178.5 L362.5 178.0 L366.1 177.5 L369.7 177.0 L373.3 176.6 L376.9 176.1 L380.5 175.7 L384.1 175.3 L387.7 174.9 L391.3 174.5 L394.9 174.1 L398.5 173.8 L402.1 173.4 L405.7 173.1 L409.3 172.7 L412.9 172.4 L416.5 172.1 L420.1 171.8 L423.7 171.5 L427.3 171.2 L430.9 171.0 L434.5 170.7 L438.1 170.5 L441.7 170.2 L445.3 170.0 L448.9 169.8 L452.5 169.5 L456.1 169.3 L459.7 169.1 L463.3 168.9 L466.9 168.7 L470.5 168.6 L474.1 168.4 L477.7 168.2 L481.3 168.1 L484.9 167.9 L488.5 167.8 L492.1 167.6 L495.7 167.5 L499.3 167.3 L502.9 167.2 L506.5 167.1 L510.1 167.0 L513.7 166.8 L517.3 166.7 L520.9 166.6 L524.5 166.5 L528.1 166.4 L531.7 166.3 L535.3 166.2 L538.9 166.1 L542.5 166.0 L546.1 166.0 L549.7 165.9 L553.3 165.8 L556.9 165.7 L560.5 165.7 L564.1 165.6 L567.7 165.5 L571.3 165.5 L574.9 165.4 L578.5 165.3 L582.1 165.3 L585.7 165.2 L589.3 165.2 L592.9 165.1 L596.5 165.1 L600.1 165.0 L603.7 165.0 L607.3 164.9" class="linea" style="stroke:var(--tinta);stroke-width:2"/><text x="115.0" y="210" class="t-titulo t-medio">núcleo</text><text x="115.0" y="224" class="t-tenue t-medio">repulsivo</text><text x="295.0" y="238" class="t-titulo t-medio">atracción intermedia</text><text x="295.0" y="254" class="t-tenue t-medio">dos piones y mesones más pesados</text><text x="520.0" y="60" class="t-titulo t-acento t-medio">cola de Yukawa</text><text x="520.0" y="76" class="t-tenue t-medio">intercambio de un pion</text><text x="340.0" y="294" class="t-tenue t-medio">distancia entre los centros de los dos nucleones</text></svg>
<figcaption>La forma típica del potencial entre dos nucleones. Más allá de unos 2 fm domina el intercambio de un pion, la cola de Yukawa; a distancias intermedias, el de dos piones y de mesones más pesados; y por debajo de medio femtómetro, una repulsión muy fuerte. La curva es un modelo sencillo, el de Malfliet y Tjon, que suma dos términos de Yukawa, uno repulsivo y otro atractivo; los potenciales realistas son más complicados y dependen del espín.</figcaption>
</figure>

La salida natural fue generalizar la idea: si el intercambio de un mesón con masa da un término de
Yukawa, el intercambio de varios mesones distintos da una suma de términos, cada uno con su alcance.
Los más pesados, de vida corta, explican lo que pasa de cerca; el pion, el más ligero, lo que pasa de
lejos. Así se construyeron durante décadas los potenciales nucleares, con bastante éxito.

Pero en los años sesenta y setenta quedó claro que protones, neutrones y piones no son partículas
elementales. Están hechos de quarks, unidos por gluones según la cromodinámica cuántica. La fuerza
fuerte de verdad es la que actúa entre quarks, y no tiene nada de alcance corto en el sentido de
Yukawa: los gluones no tienen masa. La fuerza entre nucleones es un efecto residual, un eco de la
fuerza entre los quarks que contienen, del mismo modo que la fuerza entre dos moléculas neutras es
un eco de la fuerza eléctrica entre sus cargas.

¿Significa eso que Yukawa estaba equivocado? No exactamente. Su descripción es lo que los físicos
llaman una **teoría efectiva**: no es la historia completa, pero es la descripción correcta a la
escala en la que se aplica. Hoy se sabe por qué el pion es tan ligero comparado con el resto de los
hadrones, y esa ligereza es justo lo que hace que su intercambio domine a distancias grandes. Las
teorías modernas de la fuerza nuclear, construidas a partir de las simetrías de la cromodinámica
cuántica, siguen teniendo en su primer término el intercambio de un pion de Yukawa.

## La otra interacción de Yukawa

Si hoy un físico de partículas oye «acoplamiento de Yukawa», probablemente no piense en el núcleo. En
el modelo estándar, el nombre se refiere a otra cosa, heredera directa de la misma idea: la forma en
que el campo de Higgs se acopla a los quarks y a los leptones.

Yukawa había escrito una interacción entre un campo de partículas de espín cero, su mesón[^pseudo], y los campos
de partículas como el protón y el neutrón: el producto de los campos, $g\,\phi\,\bar\psi\psi$, con una intensidad $g$. El bosón de Higgs también tiene
espín cero, y se acopla a cada fermión del modelo estándar con un término que tiene exactamente esa
forma. A ese término se le llama, en su honor, **interacción de Yukawa**, y a su intensidad, $y_f$,
acoplamiento de Yukawa. Quien lo usó por primera vez para dar masa a los leptones fue Steven Weinberg,
en 1967, en el artículo que puso en pie la teoría electrodébil[^weinberg].

Lo extraordinario es lo que hace ese término. El campo de Higgs llena todo el espacio con un valor
constante, de unos $v \approx 246$ GeV. Una partícula que se acopla a ese campo lo nota en todas partes,
y el efecto es que adquiere masa:

$$
m_f = \frac{y_f\, v}{\sqrt 2}.
$$

La cuenta es casi inmediata. Si se escribe el campo como su valor constante más lo que fluctúa
alrededor, $\phi = \phi_0 + \phi'$, el término de Yukawa $g\,\phi\,\bar\psi\psi$ se parte en dos.
Uno, $g\,\phi'\,\bar\psi\psi$, es la interacción con el bosón de Higgs propiamente dicho, la
partícula que se descubrió en 2012. El otro, $g\,\phi_0\,\bar\psi\psi$, tiene exactamente la forma
de un término de masa, con masa $g\,\phi_0$. Un acoplamiento por un valor constante: eso es la masa.

¿Por qué hace falta este rodeo? ¿No se podría escribir la masa del electrón directamente en la
teoría? Pues no: las simetrías del modelo estándar lo prohíben. La fuerza débil trata de forma distinta
a las versiones «levógira» y «dextrógira» de cada fermión, y un término de masa normal las mezclaría y
rompería esa simetría. En la teoría de partida, antes de que el Higgs tome su valor en el vacío, todos
los quarks y leptones tienen masa cero. El término de Yukawa es la única forma de engancharlos que
respeta la simetría, y la masa solo aparece cuando el campo de Higgs se asienta en su valor
constante[^steenhoek].

Hay otro detalle que casi nunca se cuenta. Los acoplamientos de Yukawa no son números sueltos, uno por
partícula, sino matrices: el Higgs puede enganchar un quark de una familia con uno de otra. Al
diagonalizar esas matrices salen las masas, pero las partículas con masa bien definida no coinciden
exactamente con las que siente la fuerza débil. Ese desajuste es la matriz CKM, la que permite que un
quark extraño se desintegre en uno up, o que un bottom pase a charm. La mezcla de sabores, y con ella
la pequeña diferencia entre materia y antimateria que se mide en los laboratorios, viene del mismo
sitio. Esa diferencia, por cierto, es demasiado pequeña para explicar por qué el universo está hecho
de materia.

Dicho de otra forma: **la masa del electrón, de los quarks y del resto de fermiones es un acoplamiento
de Yukawa disfrazado**. Cuanto más fuerte se acopla una partícula al Higgs, más pesada es. Y los
valores son de lo más desigual:

<figure class="diagrama">
<svg viewBox="0 0 640 322" role="img" aria-labelledby="d-yuk-t"><title id="d-yuk-t">Acoplamientos de Yukawa de las partículas del modelo estándar</title><path d="M110.0 16 V272" class="rejilla"/><text x="110.0" y="288" class="t-tenue t-medio">10<tspan baseline-shift="super" style="font-size:8px">−6</tspan></text><path d="M191.7 16 V272" class="rejilla"/><text x="191.7" y="288" class="t-tenue t-medio">10<tspan baseline-shift="super" style="font-size:8px">−5</tspan></text><path d="M273.3 16 V272" class="rejilla"/><text x="273.3" y="288" class="t-tenue t-medio">10<tspan baseline-shift="super" style="font-size:8px">−4</tspan></text><path d="M355.0 16 V272" class="rejilla"/><text x="355.0" y="288" class="t-tenue t-medio">10<tspan baseline-shift="super" style="font-size:8px">−3</tspan></text><path d="M436.7 16 V272" class="rejilla"/><text x="436.7" y="288" class="t-tenue t-medio">10<tspan baseline-shift="super" style="font-size:8px">−2</tspan></text><path d="M518.3 16 V272" class="rejilla"/><text x="518.3" y="288" class="t-tenue t-medio">10<tspan baseline-shift="super" style="font-size:8px">−1</tspan></text><path d="M600.0 16 V272" class="rejilla"/><text x="600.0" y="288" class="t-tenue t-medio">1</text><text x="100" y="35" class="t-titulo t-fin" style="font-size:12px">top</text><rect x="110" y="24" width="489.7" height="16" rx="2" class="relleno-acento"/><text x="593.7" y="36" class="t-fin" style="fill:var(--papel)">0,99</text><text x="100" y="63" class="t-titulo t-fin" style="font-size:12px">bottom</text><rect x="110" y="52" width="357.8" height="16" rx="2" class="barra"/><text x="473.8" y="64" class="t-tenue">0,024</text><text x="100" y="91" class="t-titulo t-fin" style="font-size:12px">tau</text><rect x="110" y="80" width="327.4" height="16" rx="2" class="barra"/><text x="443.4" y="92" class="t-tenue">0,01</text><text x="100" y="119" class="t-titulo t-fin" style="font-size:12px">charm</text><rect x="110" y="108" width="315.6" height="16" rx="2" class="barra"/><text x="431.6" y="120" class="t-tenue">0,0073</text><text x="100" y="147" class="t-titulo t-fin" style="font-size:12px">muón</text><rect x="110" y="136" width="227.3" height="16" rx="2" class="barra"/><text x="343.3" y="148" class="t-tenue">6,1 · 10<tspan baseline-shift="super" style="font-size:8px">−4</tspan></text><text x="100" y="175" class="t-titulo t-fin" style="font-size:12px">strange</text><rect x="110" y="164" width="223.0" height="16" rx="2" class="barra"/><text x="339.0" y="176" class="t-tenue">5,4 · 10<tspan baseline-shift="super" style="font-size:8px">−4</tspan></text><text x="100" y="203" class="t-titulo t-fin" style="font-size:12px">down</text><rect x="110" y="192" width="116.9" height="16" rx="2" class="barra"/><text x="232.9" y="204" class="t-tenue">2,7 · 10<tspan baseline-shift="super" style="font-size:8px">−5</tspan></text><text x="100" y="231" class="t-titulo t-fin" style="font-size:12px">up</text><rect x="110" y="220" width="89.3" height="16" rx="2" class="barra"/><text x="205.3" y="232" class="t-tenue">1,2 · 10<tspan baseline-shift="super" style="font-size:8px">−5</tspan></text><text x="100" y="259" class="t-titulo t-fin" style="font-size:12px">electrón</text><rect x="110" y="248" width="38.2" height="16" rx="2" class="barra"/><text x="154.2" y="260" class="t-tenue">2,9 · 10<tspan baseline-shift="super" style="font-size:8px">−6</tspan></text><text x="355.0" y="316" class="t-tenue t-medio">acoplamiento de Yukawa con el campo de Higgs (escala logarítmica)</text></svg>
<figcaption>El acoplamiento de Yukawa de cada fermión, calculado a partir de su masa con y = √2 · m / v. El del quark top es casi exactamente 1; el del electrón, unas 340 000 veces menor. Los neutrinos no aparecen porque sus masas, minúsculas, no se conocen bien, ni se sabe si vienen de este mecanismo.</figcaption>
</figure>

Esta tabla es uno de los grandes misterios abiertos de la física. El modelo estándar no predice esos
números: hay que medirlos y meterlos a mano. Nadie sabe por qué el del top vale casi exactamente 1 y el
del electrón seis órdenes de magnitud menos. Es como si la naturaleza hubiera escrito una fórmula
elegante y luego la hubiera rellenado con cifras al azar.

### Un juguete que se resuelve con lápiz

Para ver qué hace un término de Yukawa sin ahogarse en la teoría cuántica de campos, hay un modelo de
juguete precioso que Daniel Schubring analiza en un artículo pensado para estudiantes[^schubring]. La
idea es quitar el espacio y quedarse solo con el tiempo. El campo escalar se convierte entonces en un
oscilador armónico, un muelle con posición $q$ y frecuencia $m$, y el fermión en un único nivel de
energía $\mu$ que puede estar vacío o lleno. El acoplamiento de Yukawa es el producto de los dos,
$\lambda\, q\, N$, donde $N$ vale 0 si el nivel está vacío y 1 si está lleno:

$$
H = \tfrac12\left(p^2 + m^2 q^2\right) + \mu N + \lambda\, q N.
$$

Si el nivel está vacío, el muelle no nota nada. Si está lleno, basta con completar el cuadrado:

$$
\tfrac12 m^2 q^2 + \lambda q = \tfrac12 m^2\left(q + \frac{\lambda}{m^2}\right)^2 - \frac{\lambda^2}{2m^2}.
$$

Esa línea contiene dos efectos. El primero es que el muelle cambia de posición de equilibrio, que pasa
a ser $q = -\lambda/m^2$: la presencia del fermión deforma el campo que lo rodea, que es justo lo que,
en tres dimensiones, produce la nube del potencial de Yukawa. El segundo es que la energía del fermión
baja de $\mu$ a $\mu - \lambda^2/2m^2$. El fermión «vestido» de campo tiene otra energía, y en una
teoría con espacio eso significa otra masa. Si el acoplamiento es tan grande que esa energía se vuelve
negativa, lo más barato es tener el nivel lleno, y el estado fundamental pasa a ser uno en el que el
campo no está en cero: el campo «condensa».

Es una versión de bolsillo de las dos ideas de esta sección: un acoplamiento de Yukawa cambia la masa
de un fermión, y un campo escalar puede tener en el vacío un valor distinto de cero. En el modelo
estándar el orden es el inverso, porque es el campo de Higgs el que ya tiene ese valor en el vacío y,
a través del acoplamiento, da masa al fermión. Pero el ingrediente, el producto de un campo escalar por
un fermión, es el mismo.

El artículo tiene además una lección más técnica que me gusta mucho. El modelo es trivial si se
resuelve con la mecánica cuántica de toda la vida, como acabamos de hacer. Pero si se calcula con las
herramientas de la teoría de campos, con integrales de camino y diagramas de Feynman, aparecen
ambigüedades al ordenar los operadores e incluso una aparente contradicción a temperatura finita, que
solo se resuelve sumando los diagramas a todos los órdenes. Son las mismas herramientas con las que se
calculan los acoplamientos de Yukawa que se miden en el LHC, y esconden sutilezas incluso en el caso
más sencillo que se puede escribir.

Desde el descubrimiento del bosón de Higgs en 2012, el LHC ha ido comprobando que los acoplamientos de
Yukawa son los que predice el modelo. En 2018, ATLAS y CMS observaron la producción del Higgs junto a
una pareja de quarks top, la primera medida directa del acoplamiento más grande. El mismo año se vio
el Higgs desintegrarse en quarks bottom. Desde entonces se han ido sumando el tau y, con menos
significación estadística, el muón. Por ahora, todos encajan con la recta que dibuja la fórmula.

El intercambio de un Higgs también produce, por cierto, una fuerza de Yukawa entre fermiones, con su
exponencial y todo. Pero como el Higgs pesa 125 GeV, su alcance es de unos $1{,}6 \times 10^{-3}$ fm, y
además es tan débil entre partículas ligeras que no hay forma de medirla.

## La forma de buscar lo que no se ve

Hay un último lugar donde aparece Yukawa, y es quizá el que más me gusta. Muchas teorías que van más
allá del modelo estándar predicen partículas nuevas, ligeras y muy poco interactivas. Si existieran,
su intercambio produciría una fuerza adicional entre la materia ordinaria, una «quinta fuerza». Y como
toda fuerza con un mensajero masivo, tendría la forma de Yukawa.

Por eso los experimentos que buscan desviaciones de la ley de la gravedad de Newton a distancias
cortas no buscan cualquier desviación, sino una muy concreta:

$$
V(r) = -\frac{G\,m_1 m_2}{r}\left(1 + \alpha\, e^{-r/\lambda}\right).
$$

El término extra es una fuerza de Yukawa con una intensidad $\alpha$, relativa a la gravedad, y un
alcance $\lambda$ desconocidos. El grupo Eöt-Wash, de la Universidad de Washington, lleva décadas
midiendo la atracción entre masas separadas por fracciones de milímetro con balanzas de torsión de
una precisión asombrosa. No han encontrado nada: una fuerza de esta forma con intensidad comparable a
la gravedad queda descartada hasta escalas de unas decenas de micras[^eotwash]. Cada resultado nulo es
una región prohibida en un plano cuyos ejes son, literalmente, los dos números de la fórmula de 1935.

## Lo que me llevo

Lo que más me impresiona de esta historia no es que Yukawa acertara, sino la forma en que lo hizo.

**La primera idea:** una propiedad que se puede medir, el alcance de una fuerza, revela la masa de
algo que no se ve. Yukawa no buscó la partícula; la dedujo de la forma de una curva. Es el mismo
razonamiento que llevó a predecir Neptuno a partir de las irregularidades de Urano.

**La segunda:** los experimentos no siempre confirman las teorías de forma limpia. Durante diez años,
el mundo creyó haber encontrado el mesón de Yukawa, y era otra partícula que nadie esperaba. Que el
muón tuviera justo la masa adecuada fue una coincidencia que despistó a una generación. Hizo falta un
experimento cuidadoso, en una Roma en guerra, para deshacer el equívoco.

**La tercera:** una teoría puede ser incompleta y seguir siendo correcta. El pion no es el pegamento
fundamental del núcleo, pero la descripción de Yukawa sigue siendo la buena a la escala en que la
planteó. La física avanza muchas veces así: no tirando las teorías viejas, sino descubriendo dentro de
qué límites funcionan.

**Y la cuarta, que es más bien un asombro:** una fórmula pensada para explicar por qué no se rompe un
núcleo de helio acabó describiendo de dónde viene la masa del electrón y sirviendo de plantilla para
buscar fuerzas que quizá no existan. Las buenas ideas en física tienen la costumbre de aparecer en
sitios que su autor no podía imaginar.

## Bibliografía

- H. Yukawa, «On the Interaction of Elementary Particles. I», *Proceedings of the Physico-Mathematical Society of Japan*, 17, 48-57 (1935).
- M. Conversi, E. Pancini y O. Piccioni, «On the Disintegration of Negative Mesons», *Physical Review*, 71, 209 (1947).
- C. M. G. Lattes, H. Muirhead, G. P. S. Occhialini y C. F. Powell, «Processes Involving Charged Mesons», *Nature*, 159, 694 (1947).
- J. G. Lee, E. G. Adelberger, T. S. Cook, S. M. Fleischer y B. R. Heckel, «New Test of the Gravitational 1/r² Law at Separations down to 52 μm», *Physical Review Letters*, 124, 101101 (2020). [arXiv:2002.11761](https://arxiv.org/abs/2002.11761).
- S. Weinberg, «A Model of Leptons», *Physical Review Letters*, 19, 1264 (1967).
- J. Unturbe, «Los entresijos del descubrimiento de Yukawa», *Revista Española de Física*, 24 (4), sección Notas Históricas (2010).
- D. Schubring, «The Yukawa interaction in ordinary quantum mechanics», *European Journal of Physics*, 43 (2022), [doi:10.1088/1361-6404/ac5a7b](https://doi.org/10.1088/1361-6404/ac5a7b). [arXiv:2110.04681](https://arxiv.org/abs/2110.04681).
- Wikipedia, «[Yukawa coupling](https://en.wikipedia.org/wiki/Yukawa_coupling)» (consultado el 3 de diciembre de 2026).
- D. Steenhoek, «What is a Yukawa Coupling?», vídeo y publicación en LinkedIn (2026). [Enlace](https://www.linkedin.com/videos/david-steenhoek-a681a69_what-is-a-yukawa-coupling-a-yukawa-coupling-activity-7410163689271689216-WlWR/).

[^intercambio]: Esa imagen de partículas que van y vienen es una forma de leer los diagramas de Feynman y no hay que tomarla demasiado al pie de la letra. Las partículas intercambiadas son «virtuales»: no se pueden detectar por el camino, y no cumplen la relación habitual entre energía, momento y masa.

[^articulo]: H. Yukawa, «On the Interaction of Elementary Particles. I», *Proceedings of the Physico-Mathematical Society of Japan*, 17, 48-57 (1935). Yukawa quería unificar la fuerza nuclear y la desintegración beta, así que propuso que su partícula también podía convertir un antineutrino en un electrón, lo que implicaba, aunque él no lo vio entonces, que el propio mesón podía desintegrarse. Así, la teoría de Fermi quedaba como una aproximación de la suya. La idea resultó no ser cierta: de eso se encarga la fuerza débil, con sus propios mensajeros, los bosones W y Z.

[^signo]: Que la fuerza atraiga o repela depende del espín del mensajero. El intercambio de una partícula de espín 1, como el fotón, hace que las cargas iguales se repelan. El de una de espín 0 o 2, como el mesón de Yukawa o el hipotético gravitón, hace que se atraigan.

[^piones]: Hay tres piones: dos con carga, π⁺ y π⁻, de 139,6 MeV, y uno neutro, π⁰, de 135,0 MeV, que se identificó en 1950. Los cargados permiten el intercambio de la figura, en el que un protón y un neutrón intercambian su identidad; el neutro, el intercambio entre dos protones o dos neutrones.

[^eotwash]: Por ejemplo, J. G. Lee y colaboradores, «New Test of the Gravitational 1/r² Law at Separations down to 52 μm», *Physical Review Letters*, 124, 101101 (2020).

[^schubring]: D. Schubring, «The Yukawa interaction in ordinary quantum mechanics», *European Journal of Physics*, 2022 ([arXiv:2110.04681](https://arxiv.org/abs/2110.04681)). Es un complemento para un curso de teoría cuántica de campos; la cuenta del muelle desplazado está en su introducción y en la conclusión.

[^unturbe]: La historia de cómo llegó Yukawa a su teoría, con sus borradores y su correspondencia, está muy bien contada en J. Unturbe, «Los entresijos del descubrimiento de Yukawa», *Revista Española de Física*, 2010. De ahí salen la mayoría de los detalles de esta sección y de la siguiente.

[^unturbe2]: Todo lo que cuenta esta sección viene del artículo de Unturbe, que a su vez se apoya en el archivo de Yukawa de la Universidad de Kioto y en la correspondencia de Nishina, publicada en japonés entre 2006 y 2007.

[^stueckelberg]: Ernst Stückelberg, en Zúrich, llegó a predecir la partícula antes que Yukawa, pero no lo publicó. Pauli le hizo ver que, como nadie había encontrado una partícula con una masa ni parecida, la propuesta «debería tener un fallo».

[^steenhoek]: Un buen resumen corto de esta idea, con el término de Yukawa completo del modelo estándar escrito con dobletes y matrices, es el vídeo y la publicación de David Steenhoek «What is a Yukawa Coupling?», en LinkedIn (2026).

[^weinberg]: S. Weinberg, «A Model of Leptons», *Physical Review Letters*, 1967. Lo cuenta también el artículo «Yukawa coupling» de la Wikipedia en inglés, que tiene un buen resumen de la parte técnica.

[^pseudo]: En rigor, el pion no es un escalar sino un pseudoescalar: su campo cambia de signo al mirar el sistema en un espejo, y el término de acoplamiento lleva por eso una matriz $\gamma_5$ entre los dos campos del nucleón. El de Higgs, en cambio, sí es un escalar de verdad. Y el propio Yukawa, en 1935, construyó su campo por analogía con el potencial eléctrico, sin preocuparse aún de estos detalles.
