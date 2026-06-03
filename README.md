ProyectoWebEdu
===============

Prototipo educativo para la actividad 3: incluye HTML5, CSS3, JS, talleres interactivos, modal de confirmación e generación de PDF.

Archivos principales
- index.html
- style.css
- script.js

Cómo probar localmente
1. Abrir un servidor local (recomendado) desde la carpeta `ProyectoWebEdu`:

```powershell
python -m http.server 8000
# o con PowerShell 7+:
# dotnet tool or a simple http server
```

2. Abrir en el navegador: http://localhost:8000

Funcionalidades añadidas
- Acordeones interactivos para los talleres.
- Filtro por rol (Todos / Directivos / Estudiantes / Padres).
- Botones "Inscribirse" que rellenan el formulario y hacen scroll a Contacto.
- Modal de confirmación antes de completar la inscripción.
- Botón "Generar PDF resumen" que descarga un PDF con la descripción de talleres (usa jsPDF CDN).

Publicar en GitHub Pages (pasos locales)
1. Inicializa un repo y sube a GitHub (no incluido: credenciales):

```bash
cd ProyectoWebEdu
git init
git add .
git commit -m "Initial commit: ProyectoWebEdu with modal and PDF"
# Crea un repo en GitHub (por ejemplo via web UI) y luego:
git remote add origin https://github.com/tu-usuario/tu-repo.git
git branch -M main
git push -u origin main
```

2. En GitHub: ve a Settings → Pages → Source: selecciona `main` branch y carpeta `/ (root)` → Guardar. GitHub Pages publicará la web en unos minutos.

Si quieres, puedo:
- crear el repo localmente y hacer el commit (ya puedo hacerlo),
- o guiarte para subirlo y configurar GitHub Pages.
