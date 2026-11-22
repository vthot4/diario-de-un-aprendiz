---
titulo: Por qué 0.1 + 0.2 no da 0.3
resumen: El ordenador no se equivoca al sumar. Lo que no sabe es guardar 0,1.
fecha: 2026-11-15
categoria: informatica
etiquetas: [coma flotante, Python]
---

> **Artículo de ejemplo.** Sirve de plantilla para código y tablas; bórralo cuando quieras.

Abre Python y prueba:

```python
>>> 0.1 + 0.2
0.30000000000000004
>>> 0.1 + 0.2 == 0.3
False
```

No es un fallo de Python: JavaScript, Java o C dan lo mismo. Todos usan el formato de coma flotante
del estándar IEEE 754[^ieee].

## Un número que no cabe

Un `float` de 64 bits guarda los números en binario, con 53 bits de mantisa. En base 10, $1/3$ no
tiene una expresión finita. En base 2 le pasa lo mismo a $1/10$:

$$
0{,}1_{10} = 0{,}0\overline{0011}_2 = 0{,}000110011001100\ldots_2
$$

Así que el ordenador guarda el número más cercano que cabe en esos 53 bits. Pedirle más decimales lo
delata:

```python
>>> from decimal import Decimal
>>> Decimal(0.1)
Decimal('0.1000000000000000055511151231257827021181583404541015625')
```

Al sumar dos números que ya venían redondeados, los errores se acumulan y el resultado cae en el
vecino de `0.3`, no en el `0.3` más cercano.

## Qué hacer

| Situación | Herramienta |
|---|---|
| Comparar resultados de cálculos | `math.isclose(a, b)` |
| Dinero y contabilidad | `decimal.Decimal("0.1")` o enteros de céntimos |
| Fracciones exactas | `fractions.Fraction(1, 10)` |

La regla práctica: con números en coma flotante, nunca compares con `==`[^cero].

[^ieee]: La primera versión es de 1985. La revisión vigente es IEEE 754-2019.

[^cero]: Salvo casos muy concretos, como comprobar si un valor es exactamente cero porque lo asignaste tú.
