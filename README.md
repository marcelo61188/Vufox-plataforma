# Vufox

Plataforma educativa Vufox para estudiantes de soporte informático. La interfaz está hecha con HTML, CSS y JavaScript nativos; no requiere instalar dependencias.

## Estado actual

La página presenta la plataforma y ofrece formularios de inicio de sesión y registro. La autenticación aún no está conectada: los formularios solo muestran un aviso y no guardan ni envían credenciales. No agregues servicios ni secretos hasta que el equipo acuerde e implemente esa etapa.

## Abrir la página

Abre index.html en un navegador. Mantén la estructura de carpetas para que funcionen las rutas relativas del logo, el favicon, los estilos y el JavaScript.

Para abrir el panel del estudiante, abre dashboard.html. El acceso desde el formulario se conectará cuando esté disponible la autenticación.

## Estructura

- index.html: contenido y estructura semántica de la página.
- css/styles.css: colores, componentes, distribución y adaptación a pantallas pequeñas.
- js/app.js: cambio entre formularios, visibilidad de contraseñas y validación local.
- dashboard.html: estructura del panel del estudiante.
- css/dashboard.css: diseño adaptable del panel.
- js/dashboard-data.js: catálogo de módulos académicos.
- js/dashboard.js: presentación de datos, menús y navegación del panel.
- assets/images/mascota.webp: ilustración de la mascota.
- assets/images/logo.jpg: logotipo de Vufox.
- assets/icons/favicon.ico: icono de la pestaña del navegador.
- CONTRIBUTING.md: flujo de trabajo y formato de commits.
- .gitignore: archivos locales que Git debe omitir.

## Trabajar en equipo

1. Actualiza main antes de empezar.
2. Crea una rama breve para cada cambio, por ejemplo feat/registro o fix/favicon.
3. Haz un cambio acotado y revisa git status y git diff antes de confirmarlo.
4. Guarda cada avance terminado con un commit claro; evita acumular cambios de varios temas.
5. Integra los cambios revisados en main y actualiza tu rama antes de continuar.

Usa mensajes de commit en español o inglés, escritos como una acción y con un tema concreto. Ejemplos: feat: mejorar formulario de registro, fix: corregir ruta del favicon y docs: explicar el flujo de trabajo.

## Buenas prácticas

- Conserva separados el contenido, los estilos, el comportamiento y los recursos.
- Usa nombres descriptivos y rutas relativas dentro del proyecto.
- No guardes contraseñas ni tokens en el repositorio, archivos del proyecto o navegador.
- Evita dependencias nuevas si HTML, CSS y JavaScript nativos resuelven la necesidad.
- Añade comentarios para explicar secciones o decisiones que no resulten obvias; mantén el código fácil de leer.
- Antes de integrar cambios visuales, abre la página y comprueba los formularios y el diseño en tamaños de escritorio y celular.

## Datos del panel

El panel muestra un guion cuando todavía no conoce el progreso. La integración futura puede llamar a VufoxDashboard.render(contexto) con studentName, moduleProgress, achievementCount, streakDays, nextAchievement y activities. Cada entrada de moduleProgress usa el identificador del catálogo y puede incluir lessonCount, completedCount y durationMinutes.

Los botones emiten el evento vufox:navigate. Una futura integración puede atenderlo, cancelar el aviso temporal con preventDefault() y abrir el destino correspondiente. El evento incluye destination, moduleId y nextLesson cuando corresponda. Por ahora el panel muestra un aviso para las secciones pendientes.
