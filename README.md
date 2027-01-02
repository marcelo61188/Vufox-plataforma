# Soin

Plataforma educativa para estudiantes de soporte informático en bachillerato. Sus módulos incluyen diagnóstico de equipos, mantenimiento, sistemas operativos y redes. La interfaz está hecha con HTML, CSS y JavaScript nativos; no requiere instalar dependencias.

## Estado actual

La página presenta la plataforma y ofrece formularios de inicio de sesión y registro. El formulario de inicio de sesión muestra un aviso. El de registro valida los campos y abre una vista previa del panel. La creación de cuentas, el inicio de sesión y el envío de credenciales siguen pendientes de la integración.

## Abrir la página

Abre index.html en un navegador. Mantén la estructura de carpetas para que funcionen las rutas relativas del logo, el favicon, los estilos y el JavaScript.

Para explorar el panel del estudiante, abre dashboard.html o elige **Crear cuenta** en index.html, completa el formulario con datos de prueba y pulsa **Continuar al panel**. En el menú del panel encontrarás **Ayuda**.

Para probar el guardado de Mi perfil y verlo reflejado en el panel, abre ambas páginas desde un mismo servidor estático local. Al abrir archivos HTML directamente, cada navegador decide cómo aislar el almacenamiento de esos archivos.

### Probar y añadir lecciones

Sirve la carpeta del proyecto por HTTP, por ejemplo con Live Server o con `python -m http.server 4174 --bind 127.0.0.1`. Abre `/dashboard.html` y elige uno de los ocho módulos. Cada ruta tiene diez lecciones. Al aprobar una, se habilita la siguiente lección del módulo.

Cada pregunta admite un envío por intento. Para aprobar hay que responder todas las actividades y acertar al menos el 75 %, redondeado hacia arriba. Las lecciones actuales requieren tres aciertos de cuatro entre prácticas y evaluaciones. Si el alumno obtiene menos aciertos, puede revisar sus respuestas y usar **Repetir lección** para volver al primer paso con respuestas nuevas. Las prácticas muestran la explicación al responder y las evaluaciones la muestran en la revisión final. El botón **Sonido** permite silenciar los efectos de acierto y error.

Los ocho módulos usan `pages/lecciones/leccion.html?id=…`. El catálogo define el título y el orden de cada lección. El reproductor descarga el JSON de la lección elegida al abrirla.

1. Crea `content/lecciones/<id-del-modulo>/<id-de-la-leccion>.json`. Usa los archivos de `fundamentos-tic` como ejemplo. La propiedad `steps` contiene los pasos en orden. Usa `reading` para leer, `choice` para elegir una respuesta, `order` para ordenar y `match` para asociar. Cada actividad incluye su solución y una explicación.
2. En `js/dashboard-data.js`, añade ese `id` a la entrada correspondiente de `lessons`. El identificador debe ser único y estable porque también identifica el progreso guardado. Las entradas que solo tienen título aparecen en la ruta como lecciones en preparación.
3. Ejecuta `node scripts/check-site.cjs --sync-catalog` para actualizar la versión del catálogo y validar los archivos. La ruta y el reproductor usan el mismo orden para desbloquear la siguiente lección.

Fuentes complementarias del Módulo 3.

- Tipos de licencias y condiciones de atribución, adaptación y uso comercial. [Creative Commons](https://wiki.creativecommons.org/Es%3APreguntas_frecuentes)
- Definición de datos personales, categorías especiales y minimización. [Ley Orgánica de Protección de Datos Personales de Ecuador](https://www.spdp.gob.ec/docs/normativa/lopdp/lopdp/)
- Contraseñas, autenticación multifactor, actualizaciones y mensajes sospechosos. [CISA](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf)

Fuentes complementarias de Sistemas Operativos y Mantenimiento.

- Comparación de NTFS, exFAT y FAT32. [Microsoft Learn](https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison)
- Verificación de respaldos y pruebas de restauración. [CISA](https://www.cisa.gov/sites/default/files/publications/protecting_your_networks_from_ransomware.pdf#page=5)
- Limpieza externa de equipos, ventilación y descarga electrostática. [Guía de limpieza de Dell](https://www.dell.com/support/kbdoc/en-us/000133659/guidance-for-keeping-your-dell-technologies-equipment-clean), [guía de seguridad de Dell](https://www.dell.com/support/kbdoc/en-sk/000137973/safety-precautions-when-working-with-electrical-equipment?lang=en)

Fuentes complementarias de Redes y conectividad.

- Asignación de parámetros y funciones de transporte. [Opciones de DHCP (RFC 2132)](https://www.rfc-editor.org/info/rfc2132/), [TCP (RFC 9293)](https://www.rfc-editor.org/info/rfc9293/), [UDP (RFC 768)](https://www.rfc-editor.org/info/rfc768/)
- Cobertura inalámbrica y separación del acceso de invitados. [Referencia Wi-Fi de Cisco](https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html), [diseño de redes de invitados de Cisco](https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated_profile_ites_vertical.html)

Fuentes complementarias de Electricidad y Electrónica.

- Ley de Ohm, potencia y resistencias en serie y paralelo. [OpenStax](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel)
- Interpretación de continuidad y señales de riesgo en equipos eléctricos. [Fluke](https://www.fluke.com/en-us/learn/blog/electrical/what-is-continuity), [OSHA](https://www.osha.gov/etools/hospitals/facilities-management/electrical-safety)
- Capacidad, carga y autonomía de un UPS. [Eaton](https://www.eaton.com/us/en-us/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/ups-sizing-guide.html)

## Estructura

- index.html: contenido y estructura semántica de la página.
- css/styles.css: colores, componentes, distribución y adaptación a pantallas pequeñas.
- js/app.js: cambio entre formularios, visibilidad de contraseñas y validación local.
- dashboard.html: estructura del panel del estudiante.
- css/dashboard.css: diseño adaptable del panel.
- js/dashboard-data.js: catálogo de módulos académicos.
- scripts/check-site.cjs: comprobación de rutas y sincronización del catálogo con las pantallas internas.
- js/dashboard.js: presentación de módulos y progreso.
- js/progress-data.js: cálculo compartido del avance por lecciones y los hitos de logros.
- pages/mis-logros.html, css/achievements.css y js/achievements.js: colección de insignias y avance por módulo.
- js/student-layout.js: encabezado, menú, iconos y diálogos compartidos por las páginas internas.
- pages/mi-perfil.html, css/profile.css y js/profile.js: edición y vista previa del perfil.
- js/profile-data.js: catálogo de avatares y almacenamiento de preferencias del perfil.
- pages/ayuda.html y css/help.css: guía de uso y espacio para los contactos oficiales de soporte.
- pages/: secciones del panel, módulos y reproductor de lecciones.
- pages/modulos/: rutas de aprendizaje de los ocho módulos.
- assets/images/mascota.webp: ilustración de la mascota.
- assets/images/avatares.jpg: ilustraciones de monitor, procesador, memoria RAM y SSD para los avatares.
- assets/images/logo.jpg: imagen original de la mascota usada como emblema de Soin.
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

### Revisar el catálogo y las rutas

Ejecuta `node scripts/check-site.cjs` antes de integrar cambios. La revisión comprueba que las rutas locales existan, que cada módulo tenga su página y que todas las pantallas internas carguen la misma versión del catálogo.

Después de editar `js/dashboard-data.js`, ejecuta `node scripts/check-site.cjs --sync-catalog`. El comando actualiza las referencias del catálogo con una versión calculada a partir de su contenido, para que el navegador solicite el archivo actualizado.

## Buenas prácticas

- Conserva separados el contenido, los estilos, el comportamiento y los recursos.
- Usa nombres descriptivos y rutas relativas dentro del proyecto.
- No guardes contraseñas ni tokens en el repositorio, archivos del proyecto o navegador.
- Evita dependencias nuevas si HTML, CSS y JavaScript nativos resuelven la necesidad.
- Añade comentarios para explicar secciones o decisiones que no resulten obvias; mantén el código fácil de leer.
- Antes de integrar cambios visuales, abre la página y comprueba los formularios y el diseño en tamaños de escritorio y celular.

## Datos del panel

El panel y Mis logros usan los mismos datos de avance. La integración puede entregar `window.VufoxDashboardContext` antes de cargar la interfaz o llamar a `VufoxDashboard.render(contexto)` en el panel y `SoinAchievements.render(contexto)` en Mis logros. El contexto del panel también admite `studentName`, `streakDays` y `nextLesson`.

Cada entrada de `moduleProgress` usa el identificador del catálogo y admite `lessonCount`, `completedCount` y `durationMinutes`. Usa cero como recuento de lecciones completadas si el estudiante todavía no ha terminado ninguna en ese módulo. Si faltan recuentos, se sigue mostrando el avance de los módulos con datos y el resumen general queda pendiente.

Las insignias por lecciones se desbloquean con 1, 5, 15, 30, 50 y 80 lecciones completadas. El catálogo de insignias está en el código y se comparte entre estudiantes. Cuando se conecte la base de datos, basta con registrar una vez cada lección completada por estudiante y contar esas lecciones por módulo. Las insignias, el porcentaje general y el próximo objetivo se calculan a partir de esos recuentos.

Cuando estén disponibles las rachas, pasa `streakDays` y `bestStreakDays` como recuentos de días, y `streakActiveDates` como una lista de fechas de actividad en formato `YYYY-MM-DD` según el calendario local del estudiante. Esos campos se pueden entregar mediante el mismo contexto de Mis logros. Omite un campo mientras falten sus datos y usa `[]` cuando el historial esté disponible y no tenga actividad. Los hitos de racha son 3, 7, 14 y 30 días. Para conservar las insignias al terminar una racha, envía el récord histórico en `bestStreakDays`.

### Conectar el progreso a una base de datos

`js/lesson-storage.js` separa el reproductor, las rutas y el panel del almacenamiento. Hoy usa las claves de progreso e intentos del navegador. Para activar la base de datos, carga un script que defina `window.SoinLessonAdapter` antes de `lesson-storage.js` en las páginas que lo usan. El adaptador puede devolver promesas y usa la sesión autenticada para operar sobre el estudiante actual.

| Método del adaptador | Resultado |
| --- | --- |
| `listCompletions()` | Lista de objetos `{ lessonId, completedAt }` del estudiante. |
| `complete({ moduleId, lessonId }, round)` | Tras validar que el intento vigente aprobó, devuelve `{ completedAt, created }`. Si la lección ya estaba aprobada, devuelve la fecha original con `created: false`. |
| `listAttempts({ moduleId, lessonId })` | Devuelve `{ round, answers }`. `round` es el número del intento vigente, empezando en `0`. `answers` es un objeto indexado por paso desde `0`, inicialmente vacío. |
| `recordAttempt({ moduleId, lessonId }, round, stepIndex, { title, values })` | Devuelve la primera respuesta persistida para ese paso y ese intento, como `{ title, values }`. `values` contiene las opciones elegidas en orden. |
| `restartAttempt({ moduleId, lessonId }, round)` | Si el intento vigente está completo y quedó bajo el mínimo, abre el siguiente intento y devuelve `{ round, answers: {} }` con el nuevo número. Si la solicitud ya se aplicó, devuelve el intento vigente y sus respuestas. |

Usa milisegundos Unix para `completedAt`. Deriva el estudiante de la sesión y valida en el servidor que la lección esté disponible, que cada actividad tenga una respuesta válida y que el intento indicado siga vigente. En `complete` y `restartAttempt`, califica las respuestas guardadas contra el catálogo publicado dentro de la misma transacción. Cada actividad solo cuenta como acierto si su respuesta completa coincide con la solución. El mínimo es `Math.ceil(total * 0.75)`, donde `total` abarca todas las actividades de práctica y evaluación. El servidor debe calcularlo a partir del contenido y devolver un error con `code: 'STALE_LESSON_ROUND'` si un envío o una finalización pertenece a un intento anterior. Mantén estables los identificadores y el orden de los pasos publicados. Si cambia el significado de una actividad, versiona su contenido antes de publicarlo.

El esquema puede usar `lesson_runs` para guardar el intento vigente por `(student_id, lesson_id)`, `lesson_attempts` para las respuestas con clave única `(student_id, lesson_id, round, step_index)` y `lesson_completions` para las aprobaciones con clave única `(student_id, lesson_id)`. Serializa las escrituras de una lección por estudiante y aplica esas claves para admitir reenvíos sin duplicar aprobaciones ni reemplazar respuestas. El navegador conserva las lecciones ya completadas en versiones anteriores y lee sus respuestas como el intento `0`.

Una vez configurado el adaptador, un error remoto deja el avance pendiente y permite volver a intentar. El reproductor retoma el avance remoto a partir del último intento guardado. El progreso antiguo del navegador sigue disponible en modo local. Si se quiere llevar ese progreso a una cuenta, la importación será un paso explícito de la integración.

El panel y las páginas internas de `pages/` comparten el mismo encabezado y menú lateral. Para añadir una página interna, conserva los contenedores `dashboard-shell` y `workspace`. Carga `css/dashboard.css` y los scripts `dashboard-data.js`, `profile-data.js` y `student-layout.js` en ese orden. Usa `data-student-section` en `body` para marcar la opción activa y escribe el título con el formato «Nombre de página | Soin». La página de acceso usa su propio diseño.

Chatbot y Notificaciones se abren en barras laterales desde el menú del estudiante. Ambas barras se cierran con su botón, con la tecla Escape o con un clic fuera de ellas. Si el navegador carece de soporte para diálogos, muestra el mismo aviso en una ventana del navegador.

Las páginas de módulos están en `pages/modulos/` y comparten `css/lesson.css`. En la vista previa, **Cerrar sesión** vuelve a la pestaña **Crear cuenta**. **Seguir aprendiendo** abre la siguiente lección disponible según el progreso guardado en el navegador o lleva al catálogo cuando no queda una lección disponible.

Las páginas internas emiten el evento cancelable `vufox:navigate` al activar un enlace o un botón del menú. Una futura integración puede llamar a `preventDefault()` para gestionar la navegación. El evento incluye `destination`, `href`, `moduleId` y `nextLesson` cuando corresponda. El campo `href` queda en `null` al abrir una barra lateral.

## Preferencias del perfil

Mi perfil guarda en el navegador el nombre visible de hasta 32 caracteres, el identificador del avatar y el identificador opcional de un módulo de interés. Los avatares son recursos compartidos del proyecto. El formulario usa el adaptador de js/profile-data.js, que se puede sustituir al incorporar persistencia para cuentas.

## Conectar la autenticación

El punto de entrada del registro está en el envío de `register-panel` en js/app.js. Tras validar los campos, `openRegistrationPreview(form)` limpia el formulario y abre `dashboard.html?vista=registro`. Ese parámetro solo muestra el aviso de vista previa.

Cuando exista el servicio de autenticación, reemplaza esa llamada por el registro a través del servicio, conserva los avisos de validación y muestra los errores que devuelva. Abre el panel privado cuando el servicio confirme una sesión válida. La protección del panel y de sus datos debe comprobar la sesión en el servidor. El panel puede recibir los datos del estudiante mediante `VufoxDashboard.render(contexto)`.
