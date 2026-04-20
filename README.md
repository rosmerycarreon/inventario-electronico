# Sistema CRUD de Inventario Electronico

Aplicacion web para gestionar productos electronicos con Node.js, Express, MySQL y una interfaz web en JavaScript vanilla.

## Mejoras agregadas

- Validacion de datos en backend para nombre, categoria, precio, stock y descripcion.
- Configuracion del servidor y la base de datos mediante variables de entorno.
- Endpoint `GET /api/health` para verificar disponibilidad del servicio.
- Filtros server-side por texto, categoria y estado de stock.
- Panel visual con metricas del inventario.
- Estado visual para productos disponibles, con stock bajo y agotados.
- Vista vacia cuando no hay resultados.
- Documentacion reescrita con instalacion, configuracion y nuevas capacidades.

## Requisitos

- Node.js 14 o superior
- MySQL Server
- Navegador web moderno

## Instalacion

1. Instala dependencias:

```bash
npm install
```

2. Crea la base de datos y la tabla:

```bash
mysql -u root -p < database.sql
```

3. Configura las variables de entorno segun tu entorno local.

Variables soportadas:

- `PORT`: puerto HTTP del servidor. Valor por defecto: `3002`
- `DB_HOST`: host de MySQL. Valor por defecto: `localhost`
- `DB_PORT`: puerto de MySQL. Valor por defecto: `3306`
- `DB_USER`: usuario MySQL. Valor por defecto: `root`
- `DB_PASSWORD`: clave MySQL. Valor por defecto: vacia
- `DB_NAME`: base de datos. Valor por defecto: `inventario_electronico`

Ejemplo en PowerShell:

```powershell
$env:PORT="3002"
$env:DB_HOST="localhost"
$env:DB_PORT="3306"
$env:DB_USER="root"
$env:DB_PASSWORD="tu_clave"
$env:DB_NAME="inventario_electronico"
```

## Uso

Inicia el servidor:

```bash
npm run dev
```

o en modo normal:

```bash
npm start
```

La aplicacion quedara disponible en `http://localhost:3002`.

## Filtros y resumen

La interfaz ahora permite:

- Buscar por nombre, categoria o descripcion
- Filtrar por categoria
- Filtrar por disponibilidad: con stock, stock bajo o agotados
- Ver metricas de productos visibles, valor total, stock bajo y productos agotados

## API

### Endpoints principales

- `GET /api/health`
- `GET /api/productos`
- `GET /api/productos/:id`
- `POST /api/productos`
- `PUT /api/productos/:id`
- `DELETE /api/productos/:id`

### Query params en `GET /api/productos`

- `q`: texto libre para buscar en nombre, categoria o descripcion
- `categoria`: categoria exacta
- `stock`: `disponible`, `bajo` o `agotado`

Ejemplo:

```text
/api/productos?q=sony&categoria=Audio&stock=disponible
```

### Validaciones del backend

- `nombre`: minimo 3 caracteres
- `categoria`: debe pertenecer al catalogo permitido
- `precio`: numero mayor que 0
- `stock`: entero mayor o igual que 0
- `descripcion`: maximo 500 caracteres

## Estructura del proyecto

```text
inventario-electronico/
|-- database.sql
|-- db.js
|-- package.json
|-- README.md
|-- server.js
`-- public/
    |-- index.html
    |-- script.js
    `-- style.css
```

## Notas

- El frontend consume la API usando el mismo origen del navegador, por lo que no hace falta cambiar URLs si el servidor corre en otro puerto definido por `PORT`.
- Si la base de datos no responde al arrancar, el servidor mostrara el error de conexion en consola.
