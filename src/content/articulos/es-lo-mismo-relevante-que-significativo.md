---
titulo: ¿Es lo mismo relevante que significativo?
resumen: Un p-valor diminuto no quiere decir que un efecto sea grande, y uno grande no quiere decir que no exista. Por qué la significación estadística y la relevancia práctica responden a preguntas distintas, cómo un mismo tratamiento puede ser o no «significativo» según cuántos pacientes se estudien, y por qué el intervalo de confianza responde a las dos a la vez.
fecha: 2026-12-11
categoria: ciencia
etiquetas: [estadística, p-valor, intervalo de confianza, relevancia clínica, método científico]
---

Imagina dos titulares sobre el mismo fármaco. El primero dice que reduce el riesgo de infarto «de forma
significativa». El segundo, que hay que tratar a quinientas personas durante años para evitar un solo
infarto. Los dos pueden ser ciertos a la vez, y los dos pueden salir del mismo estudio. El primero habla
de estadística y el segundo de si merece la pena. El problema es que la palabra «significativo» suena a
lo segundo y en realidad dice lo primero.

Me encontré con esta pregunta en una práctica de una asignatura de modelado estadístico que estoy
cursando en la UNED. El enunciado era corto: «¿es lo mismo decir relevante que decir significativo?».
La respuesta corta también lo es: no. Pero justificarla bien obliga a repasar qué mide de verdad un
contraste de hipótesis, de qué depende el famoso p-valor y qué herramientas permiten juzgar las dos
cosas a la vez. Esta entrada es lo que aprendí por el camino.

**El documento completo** está aquí: [*¿Es lo mismo relevante que significativo? Significación estadística,
relevancia práctica y el papel del intervalo de confianza*](../../papers/relevancia-vs-significacion.pdf) (PDF, 8
páginas, en español, en formato IEEE). Lo escribí para esa práctica, así que es un trabajo de estudiante y puede
contener errores. Tiene las deducciones, las tablas y las referencias completas, y un fragmento de código en R para
reproducir los cálculos.

## Dos preguntas que se parecen demasiado

Cuando alguien prueba un tratamiento nuevo, un método de enseñanza o un cambio en una web, en realidad
se hace dos preguntas distintas:

- **¿Es real?** Es decir, ¿la diferencia que veo entre los dos grupos es demasiado grande para
  atribuirla a la casualidad de quiénes cayeron en cada grupo? Esto es lo que responde la
  **significación estadística**.
- **¿Importa?** Si la diferencia es real, ¿es lo bastante grande como para cambiar una decisión, para
  recetar el fármaco, cambiar el temario o rediseñar la página? Esto es la **relevancia práctica**, que
  en medicina se llama relevancia clínica.

La primera pregunta es técnica y tiene una respuesta más o menos automática. La segunda depende del
contexto, del coste, de la gravedad del problema y de quién juzgue. Un médico, un paciente y un gestor
sanitario pueden mirar el mismo resultado y llegar a conclusiones distintas sobre si importa.

Iraurgi abre su revisión sobre el tema con una frase que resume bien el problema: hay quien usa la
estadística como el borracho la farola, más para apoyarse que para iluminarse. En muchas publicaciones
el p-valor se presenta como la prueba de que algo funciona, y el adjetivo «significativo», que en
estadística tiene un sentido técnico muy preciso, se lee con su sentido de la calle: «importante».

## Qué es, y qué no es, un p-valor

El contraste de hipótesis que se enseña hoy es una mezcla de dos ideas de los años veinte y treinta
que sus autores consideraban incompatibles. Para Ronald Fisher, el p-valor era una medida continua de
cuánto chocan los datos con la hipótesis de que no hay efecto. El famoso 0,05 era una referencia
orientativa: un resultado cerca de ese valor no invitaba a celebrar ni a rendirse, sino a repetir el
experimento. Jerzy Neyman y Egon Pearson, en cambio, plantearon el contraste como una regla de
decisión: se fija de antemano un nivel α, se recogen los datos y se rechaza o no la hipótesis nula según
caiga el resultado. Ellos introdujeron la idea de que uno se puede equivocar de dos maneras.

| | No hay efecto en realidad | Sí hay efecto |
|---|---|---|
| **Sale significativo** | Falso positivo (error de tipo I, probabilidad α) | Acierto (probabilidad 1 − β, la *potencia*) |
| **No sale significativo** | Acierto | Falso negativo (error de tipo II, probabilidad β) |

En la práctica se usan las dos cosas revueltas: se fija α = 0,05 como Neyman y Pearson, pero se lee el
p-valor como una medida de evidencia, como Fisher. Gerd Gigerenzer llamó a esa mezcla el «ritual
nulo».

La definición precisa es esta: el p-valor es la probabilidad de obtener un resultado igual o más
extremo que el observado *si no hubiera ningún efecto* y se cumplieran el resto de supuestos del
modelo. De ahí salen tres cosas que no es:

1. **No es la probabilidad de que no haya efecto**, ni la de que el resultado «se deba al azar».
   Es una probabilidad de los datos suponiendo la hipótesis, no de la hipótesis viendo los datos.
2. **No mide el tamaño del efecto.** Un p-valor muy pequeño no implica un efecto grande.
3. **Depende de cosas que no son el efecto**: del tamaño de la muestra y de los sesgos del estudio.

El segundo punto es el que más me sorprendió, así que vale la pena verlo con números.

## El p-valor mezcla dos ingredientes

Supongamos que comparamos la proporción de éxitos de un tratamiento con la de un control, con $n$
personas en cada grupo. La diferencia observada entre las dos proporciones, $\hat\Delta$, es nuestra
estimación del efecto. Para saber si es significativa, se divide entre su error estándar, y el
resultado se puede escribir así:

$$
z \;=\; \sqrt{n}\;\cdot\;\frac{\hat\Delta}{\sqrt{\hat\pi_1(1-\hat\pi_1)+\hat\pi_0(1-\hat\pi_0)}}
$$

No hace falta seguir cada símbolo para ver lo importante: el estadístico es el producto de dos
factores. El de la derecha depende solo del **tamaño del efecto**, de cuánto se diferencian los grupos
en relación con la variabilidad natural. El de la izquierda, $\sqrt{n}$, depende solo de **cuántos datos
hay**. El p-valor se calcula a partir de $z$, así que mezcla los dos ingredientes sin decirte en qué
proporción.

La consecuencia es inmediata. Si el efecto no es exactamente cero, por pequeño que sea, basta con
aumentar $n$ para que $z$ crezca todo lo que haga falta y el p-valor se acerque a cero. Con un éxito
basal del 50 %:

| Diferencia entre grupos | Personas por grupo para que salga significativa (5 %) |
|---|---|
| 20 puntos porcentuales | unas 44 |
| 10 puntos | unas 188 |
| 5 puntos | unas 765 |
| 1 punto | unas 19 000 |

Cualquier diferencia acaba siendo «significativa» si la muestra es lo bastante grande. Iraurgi lo dice
con algo de ironía: conseguir significación estadística es relativamente fácil, aunque caro, porque
basta con reclutar más gente; lo difícil, y lo que de verdad persigue la investigación, es conseguir
efectos grandes. En la época de los grandes volúmenes de datos esto ya no es una curiosidad: con
millones de registros, prácticamente todo sale significativo.

### El reverso: efectos importantes que no se ven

El mismo mecanismo funciona al revés. Con pocos datos, el error estándar es enorme y efectos grandes e
importantes pueden no llegar a la significación. Con 10 personas por grupo, la probabilidad de detectar
una diferencia real de 20 puntos, que es enorme, ronda el 14 %. Para tener un 80 % de probabilidades de
verla hacen falta unas 93 personas por grupo; para una diferencia de 10 puntos, unas 388.

Un estudio pequeño que «no encuentra diferencias» es, muchas veces, un estudio que no podía
encontrarlas. Douglas Altman y Martin Bland lo resumieron en el título de un artículo célebre: la
ausencia de evidencia no es evidencia de ausencia.

### El baile de los p-valores

Hay una tercera razón para no fiarse del p-valor como medida de importancia: cambia muchísimo de un
estudio a otro aunque la realidad sea la misma. Geoff Cumming lo llamó «el baile de los p-valores».

Para verlo he simulado veinte veces el mismo ensayo: 100 personas por grupo, un tratamiento que
funciona en el 70 % de los casos frente a un control que funciona en el 50 %. El efecto real es de 20
puntos, grande y el mismo en todas las réplicas. Cada línea es un ensayo con su intervalo de confianza;
a la derecha, su p-valor.

<figure class="diagrama ancho">
<svg viewBox="0 0 920 420" role="img" aria-labelledby="d-baile-t"><title id="d-baile-t">Veinte réplicas simuladas del mismo ensayo: intervalos de confianza y p-valores</title><rect x="350.8" y="22" width="369.2" height="340" class="caja-acento" style="stroke:none;opacity:.5"/><path d="M166.2 22 V362" class="rejilla"/><text x="166.2" y="378" class="t-tenue t-medio">-0,1</text><path d="M258.5 22 V362" class="rejilla"/><text x="258.5" y="378" class="t-tenue t-medio">0,0</text><path d="M350.8 22 V362" class="rejilla"/><text x="350.8" y="378" class="t-tenue t-medio">0,1</text><path d="M443.1 22 V362" class="rejilla"/><text x="443.1" y="378" class="t-tenue t-medio">0,2</text><path d="M535.4 22 V362" class="rejilla"/><text x="535.4" y="378" class="t-tenue t-medio">0,3</text><path d="M627.7 22 V362" class="rejilla"/><text x="627.7" y="378" class="t-tenue t-medio">0,4</text><path d="M720.0 22 V362" class="rejilla"/><text x="720.0" y="378" class="t-tenue t-medio">0,5</text><path d="M258.5 18 V366" class="linea"/><path d="M443.1 18 V366" class="linea discontinua"/><text x="443.1" y="14" class="t-tenue t-medio">efecto real = 0,20</text><text x="350.8" y="14" class="t-acento t-fin">δ = 0,10 </text><text x="840" y="14" class="t-titulo t-medio">p-valor</text><path d="M324.6 34 H561.6" class="linea" style="stroke-width:1.8"/><circle cx="443.1" cy="34" r="3.2" class="relleno-tenue"/><text x="840" y="38" class="t-medio t-tenue">0,003</text><path d="M236.9 51 H483.1" class="linea-acento" style="stroke-width:1.8"/><circle cx="360.0" cy="51" r="3.2" class="relleno-acento"/><text x="840" y="55" class="t-medio t-acento">0,108</text><path d="M322.2 68 H563.9" class="linea" style="stroke-width:1.8"/><circle cx="443.1" cy="68" r="3.2" class="relleno-tenue"/><text x="840" y="72" class="t-medio t-tenue">0,003</text><path d="M286.7 85 H525.6" class="linea" style="stroke-width:1.8"/><circle cx="406.2" cy="85" r="3.2" class="relleno-tenue"/><text x="840" y="89" class="t-medio t-tenue">0,017</text><path d="M313.8 102 H553.8" class="linea" style="stroke-width:1.8"/><circle cx="433.8" cy="102" r="3.2" class="relleno-tenue"/><text x="840" y="106" class="t-medio t-tenue">0,005</text><path d="M357.5 119 H602.5" class="linea" style="stroke-width:1.8"/><circle cx="480.0" cy="119" r="3.2" class="relleno-tenue"/><text x="840" y="123" class="t-medio t-tenue">&lt; 0,001</text><path d="M338.9 136 H584.2" class="linea" style="stroke-width:1.8"/><circle cx="461.5" cy="136" r="3.2" class="relleno-tenue"/><text x="840" y="140" class="t-medio t-tenue">0,002</text><path d="M375.9 153 H621.0" class="linea" style="stroke-width:1.8"/><circle cx="498.5" cy="153" r="3.2" class="relleno-tenue"/><text x="840" y="157" class="t-medio t-tenue">&lt; 0,001</text><path d="M233.9 170 H486.1" class="linea-acento" style="stroke-width:1.8"/><circle cx="360.0" cy="170" r="3.2" class="relleno-acento"/><text x="840" y="174" class="t-medio t-acento">0,117</text><path d="M319.0 187 H567.1" class="linea" style="stroke-width:1.8"/><circle cx="443.1" cy="187" r="3.2" class="relleno-tenue"/><text x="840" y="191" class="t-medio t-tenue">0,004</text><path d="M406.2 204 H646.2" class="linea" style="stroke-width:1.8"/><circle cx="526.2" cy="204" r="3.2" class="relleno-tenue"/><text x="840" y="208" class="t-medio t-tenue">&lt; 0,001</text><path d="M303.2 221 H546.0" class="linea" style="stroke-width:1.8"/><circle cx="424.6" cy="221" r="3.2" class="relleno-tenue"/><text x="840" y="225" class="t-medio t-tenue">0,008</text><path d="M283.7 238 H528.6" class="linea" style="stroke-width:1.8"/><circle cx="406.2" cy="238" r="3.2" class="relleno-tenue"/><text x="840" y="242" class="t-medio t-tenue">0,020</text><path d="M330.7 255 H573.9" class="linea" style="stroke-width:1.8"/><circle cx="452.3" cy="255" r="3.2" class="relleno-tenue"/><text x="840" y="259" class="t-medio t-tenue">0,002</text><path d="M292.8 272 H538.0" class="linea" style="stroke-width:1.8"/><circle cx="415.4" cy="272" r="3.2" class="relleno-tenue"/><text x="840" y="276" class="t-medio t-tenue">0,013</text><path d="M322.2 289 H563.9" class="linea" style="stroke-width:1.8"/><circle cx="443.1" cy="289" r="3.2" class="relleno-tenue"/><text x="840" y="293" class="t-medio t-tenue">0,003</text><path d="M255.7 306 H501.2" class="linea-acento" style="stroke-width:1.8"/><circle cx="378.5" cy="306" r="3.2" class="relleno-acento"/><text x="840" y="310" class="t-medio t-acento">0,058</text><path d="M233.0 323 H487.0" class="linea-acento" style="stroke-width:1.8"/><circle cx="360.0" cy="323" r="3.2" class="relleno-acento"/><text x="840" y="327" class="t-medio t-acento">0,119</text><path d="M300.9 340 H548.3" class="linea" style="stroke-width:1.8"/><circle cx="424.6" cy="340" r="3.2" class="relleno-tenue"/><text x="840" y="344" class="t-medio t-tenue">0,010</text><path d="M375.9 357 H621.0" class="linea" style="stroke-width:1.8"/><circle cx="498.5" cy="357" r="3.2" class="relleno-tenue"/><text x="840" y="361" class="t-medio t-tenue">&lt; 0,001</text><text x="420.0" y="400" class="t-tenue t-medio">Diferencia observada entre grupos (intervalo de confianza al 95 %)</text></svg>
<figcaption>Veinte réplicas simuladas del mismo ensayo (100 personas por grupo, efecto real de 0,20, línea punteada). En rojo, las réplicas que no salen significativas. La zona sombreada marca las diferencias por encima de un umbral de relevancia de 0,10.</figcaption>
</figure>

Los p-valores van de menos de 0,001 a casi 0,12, y cuatro de los veinte ensayos «no encuentran
efecto». Si cada uno se publicara por separado, parecería que la literatura se contradice. Los
intervalos, en cambio, se solapan casi por completo y cuentan una historia mucho más estable: el
efecto está por ahí, entre algo menos de 0,1 y algo más de 0,3.

## Un mismo tratamiento, cuatro conclusiones

El ejemplo que mejor me lo aclaró es uno que plantea Iraurgi. Un ensayo compara un tratamiento nuevo
para el insomnio con el habitual. El éxito se define como dormirse en menos de veinte minutos y dormir
al menos seis horas. Antes de empezar, los clínicos deciden que una mejora de **10 puntos** en la
proporción de éxitos sería la mínima que les haría cambiar de tratamiento. Ese umbral, que llamaré
$\delta$, es la clave de todo lo que sigue.

El ensayo se repite en cuatro contextos de distinto tamaño:

| Estudio | Personas por grupo | Éxito nuevo / habitual | Diferencia | IC 95 % | p |
|---|---|---|---|---|---|
| 1 | 10 | 70 % / 50 % | 0,20 | −0,22 a 0,62 | 0,36 |
| 2 | 100 | 70 % / 50 % | 0,20 | 0,07 a 0,33 | 0,004 |
| 3 | 1000 | 70 % / 50 % | 0,20 | 0,16 a 0,24 | < 10⁻¹⁹ |
| 4 | 1000 | 55 % / 50 % | 0,05 | 0,006 a 0,094 | 0,025 |

Los tres primeros estudios tienen **exactamente el mismo efecto**: una mejora de 20 puntos, el doble del
mínimo relevante. Solo cambia el número de pacientes, y el p-valor pasa de 0,36 a 0,004 y a un número
con diecinueve ceros. El estudio 1 es el caso de un efecto relevante que no sale significativo porque no
tenía datos suficientes. El estudio 4 es el contrario: con mil pacientes por grupo, una mejora de solo 5
puntos, la mitad del umbral, sale significativa. Es real, pero ningún clínico cambiaría de tratamiento
por ella.

Si solo miráramos el p-valor, el estudio 4 sería «mejor» que el 1. Es justo al revés.

## El intervalo de confianza responde a las dos preguntas

La herramienta que deshace el lío ya estaba en la tabla: el intervalo de confianza. Martin Gardner y
Douglas Altman llevan defendiendo desde 1986 que los resultados se presenten con intervalos y no solo
con p-valores, y todas las fuentes que he leído insisten en lo mismo.

Un intervalo de confianza al 95 % es el rango de valores del efecto que son compatibles con los datos.
Su gracia es que responde a las dos preguntas a la vez:

- **¿Es real?** Si el intervalo no incluye el cero, el resultado es significativo.
- **¿Importa?** Basta con compararlo con el umbral $\delta$ fijado de antemano.

Al ponerlo en un dibujo, las posibilidades se reducen a cinco:

<figure class="diagrama ancho">
<svg viewBox="0 0 920 310" role="img" aria-labelledby="d-ic-t"><title id="d-ic-t">Intervalos de confianza de los estudios de Iraurgi frente al cero y al umbral de relevancia</title><rect x="450.0" y="30" width="330.0" height="220" class="caja-acento" style="stroke:none;opacity:.5"/><path d="M285.0 30 V250" class="rejilla"/><text x="285.0" y="268" class="t-tenue t-medio">-0,2</text><path d="M395.0 30 V250" class="rejilla"/><text x="395.0" y="268" class="t-tenue t-medio">0</text><path d="M505.0 30 V250" class="rejilla"/><text x="505.0" y="268" class="t-tenue t-medio">0,2</text><path d="M615.0 30 V250" class="rejilla"/><text x="615.0" y="268" class="t-tenue t-medio">0,4</text><path d="M725.0 30 V250" class="rejilla"/><text x="725.0" y="268" class="t-tenue t-medio">0,6</text><path d="M395.0 26 V254" class="linea"/><path d="M450.0 26 V254" class="linea-acento discontinua"/><text x="389.0" y="20" class="t-tenue t-fin">sin efecto</text><text x="456.0" y="20" class="t-acento">umbral de relevancia δ = 0,10</text><text x="20" y="49" class="t-titulo">Estudio 1</text><text x="20" y="64" class="t-tenue">n = 10 por grupo</text><path d="M274.0 52 H736.0" class="linea" style="stroke-width:2"/><path d="M274.0 47 V57 M736.0 47 V57" class="linea"/><circle cx="505.0" cy="52" r="4.5" class="relleno-acento"/><text x="746.0" y="56" class="t-tenue">no concluyente</text><text x="20" y="93" class="t-titulo">Estudio 2</text><text x="20" y="108" class="t-tenue">n = 100 por grupo</text><path d="M433.5 96 H576.5" class="linea" style="stroke-width:2"/><path d="M433.5 91 V101 M576.5 91 V101" class="linea"/><circle cx="505.0" cy="96" r="4.5" class="relleno-acento"/><text x="586.5" y="100" class="t-tenue">significativo, relevancia incierta</text><text x="20" y="137" class="t-titulo">Estudio 3</text><text x="20" y="152" class="t-tenue">n = 1000 por grupo</text><path d="M483.0 140 H527.0" class="linea" style="stroke-width:2"/><path d="M483.0 135 V145 M527.0 135 V145" class="linea"/><circle cx="505.0" cy="140" r="4.5" class="relleno-acento"/><text x="537.0" y="144" class="t-tenue">significativo y relevante</text><text x="20" y="181" class="t-titulo">Estudio 4</text><text x="20" y="196" class="t-tenue">n = 1000 por grupo</text><path d="M398.3 184 H446.7" class="linea" style="stroke-width:2"/><path d="M398.3 179 V189 M446.7 179 V189" class="linea"/><circle cx="422.5" cy="184" r="4.5" class="relleno-acento"/><text x="458.0" y="188" class="t-tenue">significativo pero trivial</text><text x="20" y="225" class="t-titulo">Hipotético</text><text x="20" y="240" class="t-tenue">n = 2000 por grupo</text><path d="M383.4 228 H417.5" class="linea" style="stroke-width:2"/><path d="M383.4 223 V233 M417.5 223 V233" class="linea"/><circle cx="400.5" cy="228" r="4.5" class="relleno-acento"/><text x="458.0" y="232" class="t-tenue">despreciable (ni lo uno ni lo otro)</text><text x="505.0" y="290" class="t-tenue t-medio">Diferencia en la proporción de éxitos (estimación e intervalo de confianza al 95 %)</text></svg>
<figcaption>Los cuatro estudios de Iraurgi frente al cero (línea continua) y al umbral de relevancia (línea discontinua y zona sombreada). El quinto caso es hipotético y lo añado para completar las cinco situaciones posibles.</figcaption>
</figure>

| Dónde cae el intervalo | ¿Significativo? | ¿Relevante? |
|---|---|---|
| Entero por encima de $\delta$ | Sí | Sí |
| Excluye el cero pero incluye $\delta$ | Sí | No se sabe |
| Excluye el cero y queda por debajo de $\delta$ | Sí | No, es trivial |
| Incluye el cero y valores por encima de $\delta$ | No | No concluyente |
| Incluye el cero y queda entero por debajo de $\delta$ | No | No, es despreciable |

Esta lectura descubre un matiz que el p-valor esconde. Iraurgi presenta el estudio 2 como significativo
y clínicamente importante, porque la diferencia observada duplica el umbral. Pero su intervalo empieza
en 0,07, por debajo de $\delta$. Con cien pacientes por grupo, lo que se puede afirmar con firmeza es que
el tratamiento funciona. Que funcione *lo suficiente* es probable, pero no seguro. Solo el estudio 3
permite afirmar las dos cosas. En el baile de los p-valores pasa lo mismo: en 16 de las 20 réplicas el
intervalo incluye valores por debajo del umbral, a pesar de que el efecto real lo duplica.

### Demostrar que algo no importa

La quinta situación merece un comentario aparte, porque es la única que permite decir con propiedad
que un efecto *no tiene importancia*. Un contraste normal no sirve para eso: no rechazar la hipótesis
nula no demuestra que el efecto sea cero, solo que no se ha podido ver. Para demostrar que un efecto es
despreciable existen los **contrastes de equivalencia**, que dan la vuelta a las hipótesis. El más
usado, el TOST de Schuirmann, equivale a comprobar si el intervalo de confianza al 90 % cae entero
entre $-\delta$ y $+\delta$. Y, otra vez, todo depende de haber fijado $\delta$ antes de mirar los datos.

## Cómo se mide la relevancia

Si la relevancia depende de un umbral, la siguiente pregunta es cómo se expresa el efecto para poder
compararlo con él. Hay varias formas, y algunas engañan más que otras.

### Riesgo relativo frente a riesgo absoluto

Cuando el resultado es sí o no (muere o no muere, se cura o no), un efecto se puede contar de dos
maneras. Supongamos que un fármaco reduce la mortalidad del 10 % al 8 %:

- **En términos relativos**, el riesgo baja un 20 %: de cada cinco muertes, se evita una.
- **En términos absolutos**, el riesgo baja 2 puntos porcentuales.

De la reducción absoluta sale una medida muy intuitiva, el **número necesario a tratar** (NNT): cuántas
personas hay que tratar para evitar un evento. Es simplemente el inverso de la reducción absoluta. Con 2
puntos, hay que tratar a 50 personas para evitar una muerte.

Ahora imaginemos el mismo fármaco en una población de menos riesgo, donde la mortalidad baja del 1 % al
0,8 %. La reducción relativa sigue siendo del 20 %, la misma frase en el titular. Pero la absoluta es de
0,2 puntos, y el NNT, de **500**. Es la historia de los dos titulares del principio. Por eso las
reducciones relativas pueden exagerar mucho la impresión de eficacia, sobre todo en eventos poco
frecuentes, y por eso conviene pedir siempre la cifra absoluta.

El NNT también debería ir con su intervalo de confianza. En el estudio 3 de Iraurgi, el NNT es 5 (hay
que tratar a cinco pacientes para que uno más duerma bien), con un intervalo de 4,1 a 6,3. En el
estudio 4 es 20, con un intervalo de 10,7 a 159. Y en el estudio 1 el intervalo pasa por el infinito: el
tratamiento podría beneficiar a uno de cada dos pacientes o perjudicar a uno de cada cinco. Es la
versión en NNT de «no concluyente».

### Tamaños del efecto

Cuando el resultado es una medida continua, lo más interpretable suele ser la diferencia en las
unidades originales: kilos, puntos de un examen, minutos de sueño. Para comparar estudios que usan
escalas distintas se usan tamaños del efecto estandarizados, como la $d$ de Cohen, que divide la
diferencia de medias entre la desviación típica. Jacob Cohen propuso como orientación 0,2 para un efecto
pequeño, 0,5 para uno mediano y 0,8 para uno grande, con la advertencia expresa de usarlos solo a falta
de algo mejor en cada campo.

Lo bonito de la $d$ es que no crece con el tamaño de la muestra. Es exactamente el factor de la derecha
de la fórmula de antes, separado del $\sqrt{n}$. Si el p-valor mezcla efecto y muestra, el tamaño del
efecto se queda solo con lo primero.

### De dónde sale el umbral

Todo lo anterior descansa en $\delta$, así que la pregunta del millón es quién lo decide. En medicina se
llama **diferencia mínima clínicamente importante**, y Jaeschke, Singer y Guyatt la definieron en 1989
como la menor diferencia que los pacientes perciben como beneficiosa y que justificaría cambiar de
tratamiento. Para estimarla hay dos familias de métodos: los de anclaje, que relacionan los cambios en
una escala con lo que el propio paciente dice sentir, y los basados en la variabilidad de la medida.
Norman, Sloan y Wyrwich observaron algo curioso: en escalas de calidad de vida, esa diferencia mínima
cae con una regularidad notable en torno a media desviación típica.

Lo importante es que el umbral se fije **antes** del estudio. Si se decide después de ver los datos, es
demasiado fácil colocarlo justo donde conviene.

## Cuando el umbral se convierte en un fin

Reducir cada estudio a un «significativo» o «no significativo» con un corte arbitrario tiene efectos que
van más allá de interpretar mal un resultado. Si las revistas publican sobre todo resultados
significativos, se acumula un sesgo de publicación: los estudios que no encontraron nada se quedan en
un cajón. Si los investigadores necesitan llegar a p < 0,05, aparece la tentación de probar análisis
distintos hasta conseguirlo. Simmons, Nelson y Simonsohn demostraron en 2011 que bastan unas pocas
decisiones analíticas no declaradas para que la tasa de falsos positivos supere con creces el 5 %.

En 2016, la American Statistical Association publicó por primera vez una declaración formal sobre los
p-valores, en la que recordaba, entre otras cosas, que no miden el tamaño ni la importancia de un
efecto. En 2019 un número especial de su revista propuso dejar de usar la expresión «estadísticamente
significativo», y más de ochocientos investigadores firmaron un comentario en *Nature* contra el uso
dicotómico de la significación. Otros autores proponen lo contrario: mantener el umbral pero bajarlo a
0,005 para los descubrimientos nuevos. El debate sigue abierto, pero en una cosa están de acuerdo
todos: el p-valor, por sí solo, no basta.

Y una última advertencia que conviene no olvidar: ni la significación ni la relevancia garantizan que
un efecto sea causal. Aumentar la muestra reduce el error aleatorio, pero no corrige un mal diseño. Un
resultado significativo y relevante en un estudio observacional mal planteado sigue siendo una
asociación.

## Lo mismo pasa en una regresión

Todo esto no es exclusivo de los ensayos clínicos. En una regresión lineal, cada coeficiente se contrasta
dividiendo su estimación entre su error estándar, y ese error estándar se hace más pequeño cuantos más
datos hay. Un coeficiente con p < 0,001 puede corresponder a un efecto ridículo si la muestra es grande.

En la propia práctica de la asignatura aparecían tres casos que encajan en las cinco situaciones:

- En un modelo del peso de deportistas, cada centímetro de cintura se asocia con 0,60 kg más de peso,
  con un intervalo de 0,51 a 0,69. Es significativo y relevante: diez centímetros son unos seis kilos.
- En el mismo modelo, el efecto de los kilómetros de entrenamiento no sale significativo (p = 0,62). Su
  intervalo, de −0,037 a 0,060 kg por kilómetro, parece estrecho, pero llevado al rango real de los
  datos, de 0 a 32 km, admite diferencias de casi 2 kg. No se puede decir que el efecto sea despreciable.
- En un estudio de antes y después con diez estudiantes, la mejora media de 1,3 puntos sobre 30 no es
  significativa, pero el intervalo, de −1,95 a 4,55, no descarta una mejora de más de cuatro puntos. Es un
  «no concluyente» de manual, como el estudio 1 del insomnio.

La lección es la misma: mirar la magnitud del coeficiente, con su intervalo, en las unidades del
problema y en el rango de valores que tiene sentido, y no solo la columna de los asteriscos.

## Lo que me llevo

**La primera idea:** «significativo» es una palabra trampa. En estadística quiere decir «difícil de
explicar por casualidad», y nada más. Desde que lo entendí, cada vez que leo «aumenta
significativamente» me pregunto cuánto, y casi nunca viene la respuesta al lado.

**La segunda:** el p-valor es un cóctel de dos ingredientes, el tamaño del efecto y la cantidad de
datos, y no dice en qué proporción los mezcla. Por eso un mismo tratamiento puede ser significativo o
no según cuántos pacientes tenga el estudio, y por eso un efecto minúsculo acaba siendo significativo
con una muestra enorme.

**La tercera:** el intervalo de confianza, leído frente al cero y frente a un umbral fijado antes de
mirar, responde a la vez a las dos preguntas. Si tuviera que quedarme con una sola herramienta de todo
esto, sería esa.

**Y la cuarta:** la relevancia no es una propiedad de los datos, sino una decisión. Alguien tiene que
decir antes de empezar cuánto efecto merece la pena, y esa decisión no la puede tomar ninguna fórmula.

La conclusión de Iraurgi me parece la mejor forma de cerrar: un resultado significativo sin relevancia
es una anécdota, y un hallazgo relevante sin significación no se puede dar por bueno. Para afirmar que
un efecto importa hacen falta las dos cosas: que sea real y que sea lo bastante grande para importar.

## Bibliografía

- I. Iraurgi, «Evaluación de resultados clínicos I: entre la significación estadística y la relevancia clínica», *Norte de Salud Mental*, 33, 94-108 (2009).
- M. Barrera Valencia, «Diferencias estadísticamente significativas vs. relevancia clínica», *CES Medicina*, 22 (1), 89-96 (2008). [Enlace](https://www.redalyc.org/pdf/2611/261121009010.pdf).
- K. Yohannessen Vásquez, S. Alvarado Orellana y V. Vergara Villarroel, «Significancia clínica y significancia estadística. ¿Qué es más significativo?», *Neumología Pediátrica*, 19 (2), 41-45 (2024).
- S. Pita Fernández y S. Pértega Díaz, «Significancia estadística y relevancia clínica», *Cadernos de Atención Primaria*, 8, 191-195 (2001); versión revisada en Fisterra (2010).
- M. J. Gardner y D. G. Altman, «Confidence intervals rather than P values: estimation rather than hypothesis testing», *British Medical Journal*, 292, 746-750 (1986).
- D. G. Altman y J. M. Bland, «Absence of evidence is not evidence of absence», *BMJ*, 311, 485 (1995).
- G. Cumming, «Replication and p intervals», *Perspectives on Psychological Science*, 3 (4), 286-300 (2008).
- D. Lakens, «Equivalence tests: a practical primer for t tests, correlations, and meta-analyses», *Social Psychological and Personality Science*, 8 (4), 355-362 (2017).
- R. L. Wasserstein y N. A. Lazar, «The ASA statement on p-values: context, process, and purpose», *The American Statistician*, 70 (2), 129-133 (2016).
- S. Greenland y colaboradores, «Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations», *European Journal of Epidemiology*, 31, 337-350 (2016).
- J. P. Simmons, L. D. Nelson y U. Simonsohn, «False-positive psychology», *Psychological Science*, 22 (11), 1359-1366 (2011).
- V. Amrhein, S. Greenland y B. McShane, «Scientists rise up against statistical significance», *Nature*, 567, 305-307 (2019).
