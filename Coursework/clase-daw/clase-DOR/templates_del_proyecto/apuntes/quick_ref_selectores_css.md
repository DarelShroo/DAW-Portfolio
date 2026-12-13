
# 🧠 Quick Reference de Selectores CSS

## 🎯 Selectores Básicos
| Selector | Ejemplo | Descripción |
|-----------|----------|--------------|
| `*` | `* { margin: 0; }` | Selecciona **todos** los elementos. |
| `element` | `p { color: red; }` | Selecciona todos los elementos `<p>`. |
| `.clase` | `.btn { background: blue; }` | Selecciona elementos con la clase indicada. |
| `#id` | `#main { width: 100%; }` | Selecciona el elemento con el `id` indicado. |

---

## 🧩 Selectores de Combinación
| Selector | Ejemplo | Descripción |
|-----------|----------|--------------|
| `A B` | `div p {}` | Selecciona todos los `<p>` dentro de un `<div>`. |
| `A > B` | `div > p {}` | Solo los `<p>` que son **hijos directos** de `<div>`. |
| `A + B` | `h1 + p {}` | Selecciona el `<p>` que está **justo después** de `<h1>`. |
| `A ~ B` | `h1 ~ p {}` | Todos los `<p>` **hermanos posteriores** de `<h1>`. |

---

## 🎛️ Selectores de Atributo
| Selector | Ejemplo | Descripción |
|-----------|----------|--------------|
| `[attr]` | `[title] {}` | Elementos con el atributo `title`. |
| `[attr="valor"]` | `[type="text"] {}` | Atributo con valor exacto. |
| `[attr~="palabra"]` | `[class~="destacado"] {}` | Contiene una palabra en una lista separada por espacios. |
| `[attr^="inicio"]` | `[href^="https"] {}` | Atributo **empieza** por el valor indicado. |
| `[attr$="final"]` | `[src$=".png"] {}` | Atributo **termina** con el valor indicado. |
| `[attr*="parte"]` | `[title*="CSS"] {}` | Atributo **contiene** el valor indicado. |

---

## ⚙️ Selectores Pseudo-clase
| Selector | Ejemplo | Descripción |
|-----------|----------|--------------|
| `:hover` | `a:hover {}` | Cuando el usuario pasa el ratón. |
| `:active` | `button:active {}` | Mientras se hace clic. |
| `:focus` | `input:focus {}` | Cuando el elemento tiene el foco. |
| `:first-child` | `li:first-child {}` | Primer hijo de su padre. |
| `:last-child` | `li:last-child {}` | Último hijo. |
| `:nth-child(n)` | `li:nth-child(2)` | Hijo número *n*. |
| `:not(selector)` | `p:not(.destacado)` | Excluye elementos que cumplan el selector. |

---

## 🎨 Pseudo-elementos
| Selector | Ejemplo | Descripción |
|-----------|----------|--------------|
| `::before` | `p::before { content: "*"; }` | Inserta contenido antes del elemento. |
| `::after` | `p::after { content: ";"; }` | Inserta contenido después del elemento. |
| `::first-line` | `p::first-line {}` | Aplica a la primera línea. |
| `::first-letter` | `p::first-letter {}` | Aplica a la primera letra. |

---

## 🧱 Selectores de Grupo
```css
h1, h2, h3 {
  color: navy;
}
```
Aplica las mismas reglas a varios selectores.

---

## ⚡ Selectores Avanzados y Nuevos
| Selector | Ejemplo | Descripción |
|-----------|----------|--------------|
| `:is()` | `:is(h1, h2, h3) {}` | Agrupa varios selectores (más eficiente). |
| `:where()` | `:where(div p) {}` | Similar a `:is()` pero sin especificidad. |
| `:has()` | `div:has(img)` | Selecciona `<div>` que contenga `<img>`. |
| `:nth-of-type(n)` | `p:nth-of-type(2)` | Selecciona el n-ésimo de su tipo. |

---

## 📏 Especificidad
1. **Inline styles** → `1000`
2. **#id** → `100`
3. **.clase / :pseudo / [atributo]** → `10`
4. **elemento / ::pseudo-elemento** → `1`
5. `!important` → Sobrescribe todo.

---

## 🧠 Consejos Rápidos
- Evita usar `!important` salvo casos extremos.  
- Prefiere clases a IDs para reutilizar estilos.  
- Usa combinadores con cuidado: afectan al rendimiento.  
- Valida tus selectores con [CSS Specificity Calculator](https://specificity.keegan.st/).

---

**Autor:** ChatGPT (GPT‑5)  
**Asignatura:** DOR – Desarrollo de Interfaces Web  
**Formato:** Quick Reference CSS Selectors  
**Fecha:** 2025
