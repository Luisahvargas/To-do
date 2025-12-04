**Descripción del proyecto**

Esta es una aplicación sencilla de gestión de tareas (To-Do App) creada para practicar y evaluar conocimientos básicos de desarrollo Full Stack usando:

Frontend: React
Backend: Node.js + Express
Persistencia: En memoria (array)

**La aplicación permite:**

* Crear tareas
* Listarlas en tiempo real
* Editar y cancelar edición
* Marcar como completadas
* Eliminarlas
* Mostrar alertas (éxito / error)


**Tecnologías utilizadas**

Frontend

React
JavaScript (ES6+)
Axios
CSS básico

Backend

Node.js
Express
CORS
uuid (IDs únicos para las tareas)


**Estructura del proyecto**

Proyecto TO-DO/
│
├── backend/
│   ├── server.js
│   └── package.json
│
└── frontend/
   ├── src/
   │   ├── App.js
   │   ├── App.css
   │   ├── api.js
   │   └── components/
   └── package.json

**Requisitos previos**

Antes de comenzar, debes tener instalado:

* Node.js
* Visual Studio Code (opcional)

**Configurar el Backend (Node.js + Express)**

cd backend
npm install
npm start

El backend estará disponible en:
http://localhost:4000/tasks

**Configurar el Frontend (React)**
cd frontend
npm install
npm start


El frontend estará disponible en:
http://localhost:3000

**Comunicacion de Frontend y Backend**

El frontend usa Axios para consumir la API del backend.

API - Endpoints del Backend
* GET /tasks
Retorna todas las tareas.
* POST /tasks
Crea una tarea nueva.
* PUT /tasks/:id
Actualiza una tarea (marcar como completada, cambiar título, etc.)
* DELETE /tasks/:id
Elimina una tarea.

**Validaciones del Backend**

* No se permite crear una tarea sin título.
* Si una tarea no existe, responde con error 404.
* Manejo de errores con estados HTTP correcto
* Todas las respuestas se envían en formato JSON.

**Validaciones del Frontend**

* Alertas visuales para éxito y error
* Validación de campos vacíos
* Manejo de errores con mensajes descriptivos
* Cancelación de edición sin afectar datos reales

**UI/UX**

* Fondo degradado azul suave para una experiencia más agradable
* Paneles diferenciados para formulario y listado
* Alertas fijas y centradas abajo
* Colores de estados:

Rojo → Pendiente
Verde → Completado

**Decisiones técnicas importantes**

Se usa persistencia en memoria porque es más simple para un proyecto básico.
Se usa Express por su facilidad para crear APIs REST.
La aplicación está dividida en frontend y backend separados, imitando un entorno real.

React se usa con:
useState para manejar estados
useEffect para cargar datos
Componentes simples y reutilizables