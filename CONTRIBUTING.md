# Contribuir a Vufox

Esta guía ayuda a que los cuatro integrantes puedan trabajar con cambios claros y fáciles de revisar.

## Antes de empezar

- Instala Git y configura tu nombre y correo para los commits.
- Abre la carpeta del proyecto y revisa README.md.
- Actualiza la rama principal antes de crear una rama de trabajo.

## Flujo recomendado

1. Trabaja en una rama por tarea. Usa nombres cortos como feat/lecciones, fix/estilos-movil o docs/plan.
2. Mantén cada cambio enfocado. Si aparecen tareas distintas, guárdalas en commits separados.
3. Revisa git status y git diff para asegurarte de qué archivos van a entrar al commit.
4. Guarda cada avance terminado con un commit.
5. Comparte la rama para revisión e intégrala en main cuando el equipo esté de acuerdo.
6. Borra las ramas ya integradas para mantener el repositorio ordenado.

## Mensajes de commit

Usa el formato tipo: descripción breve:

- feat: función o contenido nuevo.
- fix: corrección de un problema.
- docs: documentación.
- style: cambios de formato o presentación sin alterar el comportamiento.
- refactor: reorganización interna sin cambiar el resultado visible.

Ejemplos: feat: agregar tarjetas de lecciones, fix: ajustar formulario en celular, docs: actualizar instrucciones de inicio.

## Cuidado de datos

No subas contraseñas, claves API, tokens ni datos personales de estudiantes. Los archivos .env están excluidos por .gitignore; comparte cualquier secreto mediante un canal seguro y configúralo localmente.
