# 🎯 CSS & Mockups Quick Reference

---

## 🧠 Selectores CSS y Especificidad

### 🔹 Tipos de Selectores

| Tipo | Ejemplo | Descripción |
|------|----------|---------------|
| Universal | `*` | Todos los elementos |
| De tipo | `div`, `p`, `a` | Selecciona etiquetas específicas |
| De clase | `.boton` | Elementos con `class="boton"` |
| De ID | `#principal` | Elemento con `id="principal"` |
| De atributo | `[type="text"]` | Elementos con atributo específico |
| Pseudo-clase | `a:hover` | Estado o condición especial |
| Pseudo-elemento | `p::first-line` | Parte específica del elemento |
| Descendiente | `div p` | `<p>` dentro de `<div>` |
| Hijo directo | `div > p` | `<p>` hijo directo de `<div>` |
| Hermano adyacente | `h1 + p` | `<p>` justo después de `<h1>` |
| Hermano general | `h1 ~ p` | Todos los `<p>` después de `<h1>` |
| Grupo | `h1, h2, h3` | Varios elementos |
| Negación | `:not(.activo)` | Todos menos los `.activo` |

### ⚖️ Especificidad

| Tipo | Valor | Ejemplo |
|-------|--------|----------|
| En línea | 1000 | `style="color:red"` |
| ID | 100 | `#id` |
| Clase / atributo / pseudo-clase | 10 | `.rojo`, `[type]`, `:hover` |
| Elemento / pseudo-elemento | 1 | `div`, `::before` |

**Reglas:**
1. Mayor especificidad gana.
2. Si empatan, gana el que esté más abajo.
3. `!important` sobrescribe todo (usar con cuidado).

---

## 💪 Propiedades Flexbox

### 🔹 Contenedor

```css
display: flex;
flex-direction: row | row-reverse | column | column-reverse;
flex-wrap: nowrap | wrap | wrap-reverse;
flex-flow: <direction> <wrap>;
```

### 🧭 Alineación

| Propiedad | Eje | Función |
|------------|------|----------|
| `justify-content` | principal | Distribuye horizontalmente |
| `align-items` | secundario | Alinea verticalmente |
| `align-content` | secundario (multi-línea) | Espaciado entre filas |

### 🔹 Ítems Flex

| Propiedad | Función |
|------------|----------|
| `flex-grow` | Cuánto crece |
| `flex-shrink` | Cuánto reduce |
| `flex-basis` | Tamaño base |
| `flex` | Atajo de los tres |
| `align-self` | Alineación individual |
| `order` | Cambia orden visual |

---

## 🧩 Propiedades Grid

### 🔹 Activar Grid

```css
display: grid;
```

### 🔹 Definir estructura

```css
grid-template-columns: 1fr 2fr 1fr;
grid-template-rows: 100px auto;
gap: 10px;
```

### 🔹 Funciones útiles

```css
repeat(3, 1fr);
minmax(100px, 1fr);
auto-fit | auto-fill;
```

### 🔹 Posicionamiento de ítems

```css
grid-column: 1 / 3;
grid-row: 2 / span 2;
```

### 🔹 Áreas con nombre

```css
grid-template-areas:
  "header header"
  "sidebar main"
  "footer footer";
```

### 🔹 Alineación

| Propiedad | Se aplica a | Función |
|------------|--------------|----------|
| `justify-items` | contenedor | Alineación horizontal |
| `align-items` | contenedor | Alineación vertical |
| `justify-content` | contenedor | Alineación del grid completo |
| `align-content` | contenedor | Espaciado entre filas |
| `justify-self` | ítem | Alineación individual horizontal |
| `align-self` | ítem | Alineación individual vertical |

---

## 🎨 Mockups

### 🔹 Qué es
Un **mockup** es una **representación visual detallada** del producto final (app, web, cartel, etc.) sin funcionalidad real.

### 🔹 Función
- Visualizar la **apariencia final** del producto.
- Detectar errores de diseño antes del desarrollo.
- Comunicar la **intención visual** al cliente o equipo.
- Facilitar el feedback visual.

### 🔹 Diferencias clave

| Etapa | Qué muestra | Nivel de detalle |
|--------|--------------|------------------|
| Wireframe | Estructura básica | Bajo |
| Mockup | Diseño visual real | Medio / Alto |
| Prototipo | Versión interactiva | Muy alto |

### 🔹 Características
- Colores, tipografías y estilo final.
- Disposición precisa de los elementos.
- Fácil de modificar.
- Permite presentación profesional del diseño.

### 🔹 Tipos
| Tipo | Descripción |
|------|--------------|
| De interfaz (UI) | Pantallas de apps o webs. |
| De producto físico | Diseño sobre objetos reales. |
| De presentación | Producto en contexto realista. |

### 🔹 Herramientas populares
| Herramienta | Tipo | Características |
|--------------|------|------------------|
| **Figma** | Web/App | Colaborativo, vectorial, prototipado. |
| **Adobe XD** | Escritorio | Diseño rápido y profesional. |
| **Sketch** | Mac | Ideal para UI/UX. |
| **Canva** | Web | Fácil y rápido. |
| **Smartmockups** | Web | Mockups realistas de productos. |
| **Photoshop** | Escritorio | Mockups detallados con PSDs. |

---

✅ **Resumen Final**

- **Selectores CSS:** definen qué elementos estilizar.
- **Especificidad:** determina qué regla gana.
- **Flexbox:** controla alineación y distribución en una dimensión.
- **Grid:** estructura bidimensional con filas y columnas.
- **Mockups:** muestran el aspecto final del producto antes de programar.

