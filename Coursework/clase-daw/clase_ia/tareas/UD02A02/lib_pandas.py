import pandas as pd
import matplotlib
matplotlib.use('TkAgg')

############
## Pandas ##
############

# Cargar el dataset Iris con pd.read_csv() o desde sklearn.datasets.
iris_dataset = pd.read_csv("./Iris.csv")

# Usar df.head(), df.info() y df.describe().

print(
    "=== HEAD ===\n", iris_dataset.head(), "\n\n",
)
print(
    "\n\n=== INFO ===\n", iris_dataset.info(), "\n\n",
)
print(
    "\n=== DESCRIBE ===\n", iris_dataset.describe(), "\n\n"
)

# Filtrar las filas donde sepal_length > 5 y species == 'setosa'.
sepalo_largo = iris_dataset[iris_dataset["SepalLengthCm"] > 5]
setosa = iris_dataset[iris_dataset["Species"] == "Iris-setosa"]

print("Sepalo Mayor a 5cm:\n", sepalo_largo)
print("Setosa:\n", setosa)

# Crear una nueva columna: petal_area = petal_length * petal_width.
iris_dataset["petal_area"] = iris_dataset["PetalLengthCm"] * iris_dataset["PetalWidthCm"]
print(iris_dataset, end="\n\n\n")

# Agrupar por species y calcular la media de las columnas numéricas.
species_group = iris_dataset.groupby("Species").mean()
print(species_group)

# Detectar el valor máximo de petal_width y mostrar la especie correspondiente.
maximo_petal_width_index = iris_dataset["PetalWidthCm"].idxmax()
maximo_petal_width =  iris_dataset.loc[maximo_petal_width_index, "PetalWidthCm"]
species_max = iris_dataset.loc[maximo_petal_width_index, "Species"]

print("Valor maximo de PetalWidth: \n", maximo_petal_width)
print("Especie: \n", species_max)

