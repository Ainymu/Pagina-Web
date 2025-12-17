# ⚙️ Guía de Instalación - GamePulse

## 🚀 Inicio Rápido

### Opción 1: Live Server (Recomendado)

1. **Abre Visual Studio Code**
2. Abre la carpeta del proyecto: `Página web`
3. Instala la extensión **Live Server** (si no la tienes)
   - Busca "Live Server" en extensiones
   - Instala de Ritwick Dey
4. Haz clic derecho en `index.html`
5. Selecciona **"Open with Live Server"**

✅ ¡Listo! Tu navegador abrirá automáticamente en `http://localhost:5500`

### Opción 2: HTTP Server (Node.js)

```powershell
# Navega a la carpeta del proyecto
cd "c:\Users\ainar\Desktop\Página web"

# Instala http-server globalmente (primera vez)
npm install -g http-server

# Inicia el servidor
http-server .

# Abre en tu navegador: http://localhost:8080
```

### Opción 3: Python (Si tienes Python instalado)

```powershell
# Navega a la carpeta del proyecto
cd "c:\Users\ainar\Desktop\Página web"

# Inicia el servidor
python -m http.server 8000

# Abre en tu navegador: http://localhost:8000
```

## 📋 Estructura del Proyecto

```
Página web/
├── 📄 index.html           # Página principal
├── 🎨 style.css            # Estilos CSS
├── 📁 data/
│   └── 📊 games.json       # Base de datos de juegos
├── 📁 js/
│   └── ⚙️  app.js          # JavaScript principal
├── 📝 README.md            # Documentación completa
├── 🔧 .gitignore           # Archivos ignorados por Git
└── 📋 SETUP.md             # Este archivo
```

## 🎮 Características Principales

### 3 Secciones Dinámicas
1. **🚀 Próximos Lanzamientos** - Juegos con fecha de salida
2. **⭐ Más Populares** - Juegos con calificación
3. **📚 Catálogo Completo** - Todos los juegos con filtro

### 🔍 Filtro por Categorías
- Dropdown dinámico que se rellena automáticamente
- Botón para limpiar filtro
- Contador de resultados
- Persiste la selección con localStorage

### 💾 Datos
- 15 juegos incluidos
- Categorías: acción, rpg, shooter, aventura, indie, etc.
- Fácil de extender editando `data/games.json`

## 🛠️ Personalización

### Cambiar Nombre
En `index.html` línea 15:
```html
<div class="logo">GAME<span>PULSE</span></div>
```

### Cambiar Colores
En `style.css` líneas 1-8:
```css
:root {
    --morado-neon: #9d4edd;    /* Color principal */
    --morado-oscuro: #1a0b2e;  /* Fondo headers */
}
```

### Añadir Más Juegos
Edita `data/games.json` y añade:
```json
{
    "id": "nuevo-juego",
    "title": "Mi Juego",
    "description": "Descripción aquí",
    "image": "URL de imagen",
    "duration": "⏱️ 30h",
    "categories": ["accion", "indie"],
    "isLaunch": true,
    "isPopular": false,
    "launchDate": "2025-12-31",
    "rating": 8.5
}
```

## ⚠️ Solución de Problemas

### Error: "No se pueden cargar los datos"
- Asegúrate de estar usando un **servidor local** (no es suficiente abrir el HTML directamente)
- Live Server maneja esto automáticamente

### El filtro no funciona
- Abre la **consola del navegador** (F12)
- Verifica que `data/games.json` se haya cargado correctamente

### Los estilos no se aplican
- Limpia el **caché del navegador** (Ctrl+Shift+Del)
- Recarga la página (Ctrl+F5)

## 📚 Archivos Importantes

| Archivo | Descripción |
|---------|------------|
| `index.html` | Estructura HTML con 3 secciones |
| `style.css` | Diseño responsive completo |
| `js/app.js` | Lógica: carga, filtrado, renderizado |
| `data/games.json` | Base de datos de juegos |

## 🎯 Próximas Mejoras

- [ ] Búsqueda por texto
- [ ] Modal con detalles del juego
- [ ] Favoritos guardados
- [ ] Reseñas de usuarios
- [ ] Backend con base de datos real

## ❓ Preguntas Frecuentes

**P: ¿Puedo cambiar el número de juegos por sección?**
R: Sí, edita `js/app.js` en las funciones `renderLaunches()` y `renderPopular()` cambia `.slice(0, 3)` por el número que desees.

**P: ¿Cómo hago que un juego sea lanzamiento?**
R: En `data/games.json`, marca `"isLaunch": true`

**P: ¿Cómo cambio la fecha de lanzamiento?**
R: En `data/games.json`, edita `"launchDate": "YYYY-MM-DD"`

## 📞 Soporte

Si tienes problemas:
1. Abre la **consola** (F12) y busca errores
2. Verifica que todos los archivos estén en su lugar
3. Recarga la página completa (Ctrl+F5)

---

**¡Disfruta GamePulse! 🎮** 🚀✨
