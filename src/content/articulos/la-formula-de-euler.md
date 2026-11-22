---
titulo: La fórmula de Euler, sin magia
resumen: Por qué un número elevado a una potencia imaginaria acaba dando vueltas en un círculo.
fecha: 2026-11-08
categoria: ciencia
etiquetas: [matemáticas, números complejos]
---

> **Artículo de ejemplo.** Sirve de plantilla para fórmulas y notas al margen; bórralo cuando quieras.

Pocas igualdades tienen tanta fama como esta:

$$
e^{i\pi} + 1 = 0
$$

Junta las cinco constantes más importantes de las matemáticas en una sola línea. La primera vez que
la ves parece un truco de magia. Pero sale de una idea bastante modesta: escribir funciones como
sumas infinitas.

## Tres series

Las funciones $e^x$, $\sin x$ y $\cos x$ se pueden escribir como series de potencias[^taylor]:

$$
\begin{aligned}
e^x &= 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} + \cdots \\[0.6em]
\cos x &= 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots \\[0.6em]
\sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots
\end{aligned}
$$

Si en la primera ponemos $x = i\theta$ y usamos que $i^2 = -1$, las potencias de $i$ van rotando:
$i, -1, -i, 1, \dots$ Los términos pares quedan reales y los impares imaginarios, y al agruparlos
aparecen justo las otras dos series:

$$
e^{i\theta} = \cos\theta + i\sin\theta
$$

Esa es la fórmula de Euler, publicada en 1748[^cotes]. Con $\theta = \pi$ el coseno vale $-1$, el
seno vale $0$, y sale la identidad del principio.

## Lo que quiere decir

Leída geométricamente, $e^{i\theta}$ es el punto del círculo unidad que está a un ángulo $\theta$.
Multiplicar por $e^{i\theta}$ es *girar*. La exponencial imaginaria no crece: da vueltas. Y
$e^{i\pi} = -1$ dice simplemente que media vuelta te deja en el lado opuesto.

[^taylor]: Son sus series de Taylor alrededor de $0$. Las tres convergen para cualquier valor de $x$, también complejo.

[^cotes]: En la *Introductio in analysin infinitorum*. Roger Cotes había llegado en 1714 a un resultado equivalente escrito con logaritmos, $\ln(\cos x + i \sin x) = ix$.
