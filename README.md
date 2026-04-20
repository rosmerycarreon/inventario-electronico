# Sistema CRUD de Inventario Electrónico

Un sistema completo para gestionar inventario de productos electrónicos utilizando Node.js, Express y MySQL.

## Características

- ✅ API REST completa (CRUD)
- ✅ Interfaz web responsive
- ✅ Base de datos MySQL
- ✅ Búsqueda en tiempo real
- ✅ Validación de formularios
- ✅ Mensajes de éxito/error
- ✅ Diseño moderno con CSS

## Requisitos

- Node.js (versión 14 o superior)
- MySQL Server
- Navegador web moderno

## Instalación

1. **Clona o descarga el proyecto**
   ```bash
   git clone <url-del-repositorio>
   cd inventario-electronico
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Configura la base de datos MySQL**

   - Crea una base de datos llamada `inventario_electronico`
   - Ejecuta el script `database.sql` en tu servidor MySQL
   - O ejecuta los comandos SQL manualmente

4. **Configura la conexión a la base de datos**

   Edita el archivo `db.js` y modifica las credenciales si es necesario:
   ```javascript
   const db = mysql.createConnection({
     host: 'localhost',
     user: 'root', // Tu usuario de MySQL
     password: '', // Tu contraseña de MySQL
     database: 'inventario_electronico'
   });
   ```

## Uso

1. **Inicia el servidor**
   ```bash
   # Modo desarrollo (con nodemon)
   npm run dev

   # Modo producción
   npm start
   ```

2. **Accede a la aplicación**

   Abre tu navegador y ve a: `http://localhost:3002`

## Estructura del Proyecto

```
inventario-electronico/
├── package.json          # Configuración de dependencias
├── server.js             # Servidor Express y API REST
├── db.js                 # Configuración de conexión MySQL
├── database.sql          # Script de creación de BD
├── public/
│   ├── index.html        # Interfaz web principal
│   ├── style.css         # Estilos CSS
│   └── script.js         # Lógica JavaScript del frontend
└── README.md             # Este archivo
```

## API Endpoints

- `GET /api/productos` - Obtener todos los productos
- `GET /api/productos/:id` - Obtener un producto específico
- `POST /api/productos` - Crear nuevo producto
- `PUT /api/productos/:id` - Actualizar producto existente
- `DELETE /api/productos/:id` - Eliminar producto

## Tecnologías Utilizadas

- **Backend**: Node.js, Express.js
- **Base de datos**: MySQL
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Middleware**: CORS, Body-parser

## Funcionalidades

- 📝 Crear nuevos productos
- 📖 Leer/listar productos
- ✏️ Actualizar productos existentes
- 🗑️ Eliminar productos
- 🔍 Búsqueda en tiempo real
- 📱 Diseño responsive
- ✅ Validación de formularios
- 🎨 Interfaz moderna y atractiva

## Desarrollo

Para desarrollo, usa:
```bash
npm run dev
```

Esto iniciará el servidor con nodemon, que reiniciará automáticamente cuando hagas cambios en los archivos.

## Producción

Para producción, usa:
```bash
npm start
```

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT.

## Soporte

Si encuentras algún problema o tienes preguntas, por favor abre un issue en el repositorio.