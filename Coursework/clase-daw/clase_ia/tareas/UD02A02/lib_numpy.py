import numpy as np
import random
import timeit
import pandas as pd
import matplotlib
matplotlib.use('TkAgg')


###########
## NumPy ##
###########
def generateRandomNumber():
  return int(random.random()*100)

def generateArrayNumbers(max_long_arr):
  return [generateRandomNumber() for _ in range(max_long_arr)]

# Crear un array de 10 números aleatorios entre 0 y 100.
np_arr = np.array(generateArrayNumbers(10))
print(np_arr, end="\n\n")

#Calcular media, desviación estándar, valor máximo y mínimo.
print(
  "media:", np.mean(np_arr), "\n"
  "desviacion:", np.std(np_arr),"\n"
  "maximo:", np.max(np_arr),"\n"
  "minimo:", np.min(np_arr), "\n"
, end="\n\n")

#Crear una matriz 3×3 e invertir sus filas y columnas.
np_arr_inverse = np.array([generateArrayNumbers(3) for _ in range(3)])

print("Matriz original:\n", np_arr_inverse)
print("Matriz invertida:\n", np.flipud(np_arr_inverse), end="\n\n")

#Crear dos arrays del mismo tamaño y aplicar operaciones matemáticas: suma, resta, multiplicación y producto punto.
a = np.array(generateArrayNumbers(5))
b = np.array(generateArrayNumbers(5))
print("Array A:\n", a)
print("Array B:\n", b, end="\n\n")

print(
  "suma:", a+b, "\n"
  "resta:", a-b,"\n"
  "multiplicacion:", a*b,"\n"
  "producto:", np.dot(a,b),"\n"
)
print("\n\n")

#Medir el tiempo que tarda en sumar dos listas de Python vs. dos arrays NumPy con timeit.
def sumListElementWise(a, b):
    return [x + y for x, y in zip(a, b)]

p_arr_time = generateArrayNumbers(5_000)
np_arr_time = generateArrayNumbers(5_000)

time_p_arr = timeit.timeit(lambda: sumListElementWise(p_arr_time, p_arr_time), number=1000)
print("Tiempo Python Array:\n",  time_p_arr)

time_np_arr = timeit.timeit(lambda: sumListElementWise(np_arr_time, np_arr_time), number=1000)
print("Tiempo Numpy Array:\n",  time_np_arr, end="\n\n")
