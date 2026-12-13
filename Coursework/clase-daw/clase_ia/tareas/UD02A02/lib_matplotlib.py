import pandas as pd
import matplotlib
matplotlib.use('TkAgg')
import matplotlib.pyplot as plt

############
## Pandas ##
############

# Cargar el dataset Iris con pd.read_csv() o desde sklearn.datasets.
iris_dataset = pd.read_csv("./Iris.csv")

################
## Matplotlib ##
################

# Crear un histograma del sepal_length.
plt.hist(iris_dataset["SepalLengthCm"], bins=10, color='skyblue', edgecolor='black')
plt.title("Histograma de Sepal Length")   # título
plt.xlabel("Longitud del sépalo (cm)")    # etiqueta eje X
plt.ylabel("Frecuencia")                  # etiqueta eje Y
plt.show()  

# Crear un gráfico de barras que compare la media de petal_length por especie.
mean_petal_length = iris_dataset.groupby("Species")["PetalLengthCm"].mean()
mean_petal_length.plot(kind="bar", color="skyblue", edgecolor="black")

plt.title("Media de PetalLengthCm por Especie")
plt.xlabel("Especie")
plt.ylabel("Media PetalLengthCm")

plt.show()

# Crear un diagrama de dispersión (scatter) de sepal_length vs petal_length coloreando por especie.
lista_especies = iris_dataset["Species"].unique()
colores = ["red", "green", "blue"]

for specie, color in zip(lista_especies, colores):
   subset = iris_dataset[iris_dataset["Species"] == specie]
   plt.scatter(subset["SepalLengthCm"], subset["PetalLengthCm"],
               label=specie, color=color, alpha=0.7, edgecolors='k')

plt.legend()

plt.show()

# Personalizar el gráfico (título, etiquetas, color y leyenda).
# Colores para cada especie
species_colors = {
    "Iris-setosa": "red",
    "Iris-versicolor": "green",
    "Iris-virginica": "blue"
}

plt.figure(figsize=(8,6))

for specie, color in species_colors.items():
    subset = iris_dataset[iris_dataset["Species"] == specie]
    plt.scatter(
        subset["SepalLengthCm"], 
        subset["PetalLengthCm"],
        label=specie,       # leyenda
        color=color,        # color de los puntos
        alpha=0.7,          # transparencia
        edgecolor='k',      # borde negro
        s=80                # tamaño de los puntos
    )

# Personalización
plt.title("Relación entre SepalLength y PetalLength por Especie", fontsize=16, fontweight='bold')
plt.xlabel("Sepal Length (cm)", fontsize=12)
plt.ylabel("Petal Length (cm)", fontsize=12)
plt.legend(title="Especies")
plt.grid(True, linestyle='--', alpha=0.5)

plt.show()

