# Sistema de Registro de Ingreso a Edificio

Este documento cubre las fases **2.2 (Especificación Base)** y **2.3 (Plan de Implementación)** de acuerdo a los principios acordados.

## Especificación Base (Fase 2.2)

1. **Modelo de Datos (Persistencia JSON)**:
   El archivo `data.json` guardará un arreglo de objetos con la siguiente estructura:
   - `id`: Identificador único del registro.
   - `nombreEmpleado`: Nombre completo de la persona que ingresa.
   - `fechaHora`: Fecha y hora del momento en que se hace el registro.
   - `traeComputador`: Booleano (Sí/No).
   - `marcaComputador`: (Solo válido si traeComputador es `true`).
   - `serialComputador`: (Solo válido si traeComputador es `true`).
   - `vigilanteTurno`: Nombre del vigilante (seleccionado del menú desplegable).

2. **Rutas (Frontend & API)**:
   - **Frontend `/`**: Interfaz donde visualizaremos el formulario amigable para el usuario. Tendremos validaciones de campos requeridos y deshabilitación visual de los campos relacionados al PC si no aplican.
   - **Backend API `/api/ingresos`**: Un endpoint de tipo POST que recibirá la información enviada desde el formulario, leerá el archivo físico `data.json` y adicionará el nuevo registro para mantener la persistencia.

3. **Interfaz e Interacciones**:
   - Diseño moderno y veloz sin fricciones (Glassmorphism, tarjetas elevadas, colores amigables) hecho con **Vanilla CSS** puro (por buenas prácticas y velocidad, sin Tailwind salvo que lo solicites explicitamente).
   - El menú desplegable del vigilante tendrá 3-4 nombres de prueba por el momento.
   - Almacenamiento rápido (<1 seg) con notificación visual (Check verde) de éxito.

---

## User Review Required

> [!IMPORTANT]
> El proyecto base se instalará sobre la carpeta principal (root) de tu repositorio vacío `TallerAIGroup6`. Voy a tener que inicializar el comando usando el clásico `npx create-next-app` seleccionando "No" a Tailwind (ya que crearemos nuestros estilos para mayor exclusividad) para que use Vanilla CSS puro.

> [!NOTE]
> Para los vigilantes del menú desplegable, utilizaré nombres genéricos base (ej. "Carlos Gómez", "María Pérez", "Jorge Silva"). Déjame saber si quieres algunos en específico.

---

## Proposed Changes

### Archivos de Configuración del Backend Local
#### [NEW] `data.json`
Archivo para guardar en formato texto los registros de llegadas. Inicializará como un listado vacío `[]`.

### Sistema NextJS
#### [NEW] `app/page.tsx`
Renderizará el formulario interactivo en español. 
#### [NEW] `app/page.module.css`
Aquí pondré todo el diseño moderno enfocado en la experiencia del usuario (Animaciones suaves, colores oscuros o modo 'premium' y componentes amplios).
#### [NEW] `app/api/ingresos/route.ts`
Controlador del método POST. Accederá al File System de NodeJS (`fs`) para escribir sobre `data.json`.

---

## Open Questions

> [!WARNING]  
> ¿Podemos crear el proyecto NextJS justo en la raíz del repositorio o prefieres que los archivos vayan dentro de alguna sub-carpeta específica dentro de `TallerAIGroup6`?

## Verification Plan

### Automated Tests
*   Se levantará el servidor local usando `npm run dev` para corroborar que NextJS rutea exitosamente.
*   Se hará una petición controlada para simular el registro de un empleado desde la UI.
*   Se verificará mediante visualización en el archivo `data.json` que la inserción de nuevo texto haya sido exitosa y persistente entre varias peticiones (no volátil).

### Manual Verification
*   Te invitaré a acceder a `localhost:3000` para que hagas una prueba tú mismo y valides la agilidad de los botones y la experiencia general de usuario interactuando con el formulario.
