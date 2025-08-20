# PruebaTech - Gestor de Proyectos y Tareas

Una aplicación web moderna para la gestión de proyectos y tareas, construida con Vue 3, Vite, Tailwind CSS y Pinia.

## 🚀 Características

- **Gestión de Proyectos**: Crear, visualizar y gestionar proyectos
- **Gestión de Tareas**: Crear y organizar tareas con diferentes prioridades
- **Navegación Intuitiva**: Interfaz simple y fácil de usar
- **Estado Reactivo**: Gestión de estado con Pinia
- **Diseño Responsive**: Estilizado con Tailwind CSS

## 🛠️ Tecnologías Utilizadas

- **Vue 3**: Framework progresivo de JavaScript
- **Vite**: Herramienta de construcción rápida
- **Vue Router**: Enrutamiento para aplicaciones de una sola página
- **Pinia**: Gestión de estado moderna para Vue
- **Tailwind CSS**: Framework CSS de utilidades
- **Axios**: Cliente HTTP para realizar peticiones

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd PruebaTech
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

## 🏗️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la construcción de producción

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── HeadComponent.vue    # Navegación principal
│   ├── ProjectForm.vue      # Formulario de proyectos
│   └── TaskForm.vue         # Formulario de tareas
├── views/               # Vistas/Páginas principales
│   ├── ProjectList.vue      # Lista de proyectos
│   └── TaskList.vue         # Lista de tareas
├── store/               # Gestión de estado con Pinia
│   ├── projectStore.js      # Store de proyectos
│   └── taskStore.js         # Store de tareas
├── router/              # Configuración de rutas
│   └── indexRouter.js       # Definición de rutas
├── assets/              # Recursos estáticos
├── App.vue              # Componente raíz
├── main.js              # Punto de entrada
└── style.css            # Estilos globales
```

## 🎯 Funcionalidades

### Proyectos
- Crear nuevos proyectos con nombre, descripción, prioridad y estado
- Visualizar lista completa de proyectos en tabla
- Estados: Pendiente, En Progreso, Completado

### Tareas
- Crear nuevas tareas con título, descripción y prioridad
- Visualizar tareas en formato de cuadrícula
- Prioridades: Baja, Media, Alta
- Estados: Incompleto, Completo

## 🔧 Configuración

### Tailwind CSS
El proyecto incluye Tailwind CSS configurado con:
- PostCSS para el procesamiento
- Configuración personalizada en `tailwind.config.js`
- Estilos base, componentes y utilidades

### Vue Router
Rutas configuradas:
- `/` - Lista de Proyectos (Página principal)
- `/Task` - Lista de Tareas

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Autor

Desarrollado con ❤️ por Eduardo Bautista
