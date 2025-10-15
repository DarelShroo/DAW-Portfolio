# 🧩 CSS Grid & Flexbox Quick Reference

Guía completa y práctica con todas las propiedades esenciales y avanzadas.

---

## 🧱 CSS GRID

### **1. Contenedor Grid (Grid Container)**
Define un contenedor de cuadrícula flexible.

```css
display: grid;
display: inline-grid;
```

#### **Propiedades principales**
| Propiedad | Descripción | Ejemplo |
|------------|-------------|----------|
| **grid-template-columns** | Define el número y tamaño de columnas. | `grid-template-columns: 200px 1fr 2fr;` |
| **grid-template-rows** | Define el número y tamaño de filas. | `grid-template-rows: 100px auto;` |
| **grid-template-areas** | Define áreas con nombre para la cuadrícula. | `grid-template-areas: "header header" "sidebar main";` |
| **grid-template** | Shorthand de las tres anteriores. | `grid-template: "header header" 100px / 200px 1fr;` |
| **grid-column-gap / grid-row-gap** | Espacio entre columnas o filas. (obsoleto, usar gap) | `grid-column-gap: 20px;` |
| **gap (grid-gap)** | Espacio entre celdas. | `gap: 10px 20px;` |
| **grid-auto-columns** | Tamaño de las columnas generadas automáticamente. | `grid-auto-columns: 100px;` |
| **grid-auto-rows** | Tamaño de filas generadas automáticamente. | `grid-auto-rows: 50px;` |
| **grid-auto-flow** | Controla el flujo de colocación automática. | `grid-auto-flow: row dense;` |
| **justify-items** | Alinea contenido en el eje horizontal de cada celda. | `justify-items: center;` |
| **align-items** | Alinea contenido en el eje vertical de cada celda. | `align-items: start;` |
| **place-items** | Shorthand para `align-items` y `justify-items`. | `place-items: center start;` |
| **justify-content** | Alinea la cuadrícula completa horizontalmente. | `justify-content: space-around;` |
| **align-content** | Alinea la cuadrícula completa verticalmente. | `align-content: center;` |
| **place-content** | Shorthand de `align-content` y `justify-content`. | `place-content: center space-between;` |

---

### **2. Ítems Grid (Grid Items)**

```css
.item {
  grid-column: 1 / 3;
  grid-row: 2 / 4;
}
```

| Propiedad | Descripción | Ejemplo |
|------------|-------------|----------|
| **grid-column-start / grid-column-end** | Define inicio y fin de la columna. | `grid-column-start: 1; grid-column-end: 3;` |
| **grid-row-start / grid-row-end** | Define inicio y fin de la fila. | `grid-row-start: 2; grid-row-end: 4;` |
| **grid-column / grid-row** | Shorthand de las anteriores. | `grid-column: 1 / 3; grid-row: 2 / 4;` |
| **grid-area** | Asigna el ítem a un área con nombre o define filas/columnas. | `grid-area: header;` o `grid-area: 1 / 1 / 3 / 4;` |
| **justify-self** | Alinea horizontalmente el ítem dentro de su celda. | `justify-self: end;` |
| **align-self** | Alinea verticalmente el ítem dentro de su celda. | `align-self: center;` |
| **place-self** | Shorthand de `align-self` y `justify-self`. | `place-self: start center;` |

---

## 🧭 FLEXBOX

### **1. Contenedor Flex (Flex Container)**

```css
display: flex;
display: inline-flex;
```

#### **Propiedades principales**
| Propiedad | Descripción | Ejemplo |
|------------|-------------|----------|
| **flex-direction** | Define la dirección del eje principal. | `flex-direction: row-reverse;` |
| **flex-wrap** | Permite que los ítems pasen a otra línea. | `flex-wrap: wrap;` |
| **flex-flow** | Shorthand para direction + wrap. | `flex-flow: row wrap;` |
| **justify-content** | Alinea los ítems en el eje principal. | `justify-content: space-between;` |
| **align-items** | Alinea ítems en el eje transversal. | `align-items: stretch;` |
| **align-content** | Alinea múltiples líneas del contenedor flex. | `align-content: space-around;` |
| **gap** | Espacio entre ítems flex. | `gap: 10px;` |

---

### **2. Ítems Flex (Flex Items)**

```css
.item {
  flex: 1 1 200px;
  align-self: center;
}
```

| Propiedad | Descripción | Ejemplo |
|------------|-------------|----------|
| **order** | Define el orden visual de los ítems. | `order: 2;` |
| **flex-grow** | Cuánto crece el ítem si hay espacio disponible. | `flex-grow: 1;` |
| **flex-shrink** | Cuánto se reduce el ítem si no hay espacio. | `flex-shrink: 0;` |
| **flex-basis** | Tamaño base del ítem antes de distribuir espacio. | `flex-basis: 150px;` |
| **flex** | Shorthand para grow, shrink, basis. | `flex: 1 0 100px;` |
| **align-self** | Alinea individualmente un ítem. | `align-self: flex-end;` |

---

## 🧾 SHORTHANDS Y UTILIDADES EXTRA

### **Grid: funciones útiles**
| Función | Descripción | Ejemplo |
|----------|--------------|----------|
| **repeat()** | Repite columnas o filas. | `grid-template-columns: repeat(3, 1fr);` |
| **minmax()** | Define límites mínimo y máximo. | `grid-template-columns: minmax(150px, 1fr);` |
| **auto-fit / auto-fill** | Llenan el espacio automáticamente. | `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));` |

### **Flex: valores comunes**
| Valor | Efecto |
|--------|--------|
| `justify-content: flex-start` | Alinea al inicio del contenedor |
| `justify-content: center` | Centra horizontalmente |
| `align-items: center` | Centra verticalmente |
| `flex-wrap: wrap` | Permite que los ítems pasen a otra línea |

---

## 🔍 COMPARATIVA RÁPIDA

| Característica | Grid | Flexbox |
|----------------|-------|----------|
| Ejes principales | Dos (filas y columnas) | Uno (principal y transversal) |
| Mejor para | Layouts 2D | Layouts 1D |
| Control de alineación | Preciso en filas y columnas | Flexible en una dimensión |
| Colocación automática | Completa y densa | Secuencial |

---

## 📚 Ejemplo práctico combinado

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
}
```
