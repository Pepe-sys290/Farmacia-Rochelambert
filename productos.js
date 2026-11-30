/* =====================================================
   PRODUCTOS DESTACADOS DEL MES  ·  Farmacia Rochelambert
   =====================================================
   Este es el ÚNICO archivo que tienes que tocar cada mes.

   CÓMO AÑADIR UN PRODUCTO
   1. Copia un bloque { ... }, (desde la llave { hasta la llave } y la coma).
   2. Cambia los textos entre comillas.
   3. Para poner foto: guarda la imagen en la carpeta  images/productos/
      y escribe su ruta en "img", por ejemplo:  img: "images/productos/crema.jpg"
      Si no pones foto, se muestra el "emoji".
   4. "precio" es opcional: si lo dejas vacío ("") no se muestra.

   CÓMO QUITAR UN PRODUCTO: borra su bloque entero.
   Si borras todos, la sección se oculta sola.
   ===================================================== */

const productos = [
  {
    cat: "Categoría",              // ej. Solar, Capilar, Nutrición
    nombre: "Nombre del producto",
    desc: "Descripción breve del producto.",
    precio: "",                    // ej. "12,95 €"  (opcional)
    img: "",                       // ej. "images/productos/crema.jpg"  (opcional)
    emoji: "💊"                    // se usa si no hay foto
  },
  {
    cat: "Categoría",
    nombre: "Nombre del producto",
    desc: "Descripción breve del producto.",
    precio: "",
    img: "",
    emoji: "🧴"
  },
  {
    cat: "Categoría",
    nombre: "Nombre del producto",
    desc: "Descripción breve del producto.",
    precio: "",
    img: "",
    emoji: "🌿"
  },
  {
    cat: "Categoría",
    nombre: "Nombre del producto",
    desc: "Descripción breve del producto.",
    precio: "",
    img: "",
    emoji: "☀️"
  }
];
