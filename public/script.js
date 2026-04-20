// Variables globales
const API_URL = 'http://localhost:3002/api/productos';
let productos = [];

// Elementos del DOM
const productForm = document.getElementById('productForm');
const productsTable = document.getElementById('productsTable');
const productsBody = document.getElementById('productsBody');
const searchInput = document.getElementById('searchInput');
const messageDiv = document.getElementById('message');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const productIdInput = document.getElementById('productId');

// Cargar productos al iniciar
document.addEventListener('DOMContentLoaded', cargarProductos);

// Event listeners
productForm.addEventListener('submit', manejarSubmit);
cancelBtn.addEventListener('click', limpiarFormulario);
searchInput.addEventListener('input', filtrarProductos);

// Funciones

async function cargarProductos() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Error al cargar productos');
    productos = await response.json();
    mostrarProductos(productos);
  } catch (error) {
    mostrarMensaje('Error al cargar productos: ' + error.message, 'error');
  }
}

function mostrarProductos(productos) {
  productsBody.innerHTML = '';
  productos.forEach(producto => {
    const row = crearFilaProducto(producto);
    productsBody.appendChild(row);
  });
}

function crearFilaProducto(producto) {
  const row = document.createElement('tr');

  row.innerHTML = `
    <td>${producto.id}</td>
    <td>${producto.nombre}</td>
    <td>${producto.categoria}</td>
    <td>$${parseFloat(producto.precio).toFixed(2)}</td>
    <td>${producto.stock}</td>
    <td>${producto.descripcion || ''}</td>
    <td>${new Date(producto.fecha_registro).toLocaleDateString()}</td>
    <td>
      <button class="btn btn-edit" onclick="editarProducto(${producto.id})">Editar</button>
      <button class="btn btn-delete" onclick="eliminarProducto(${producto.id})">Eliminar</button>
    </td>
  `;

  return row;
}

async function manejarSubmit(e) {
  e.preventDefault();

  const producto = {
    nombre: document.getElementById('nombre').value,
    categoria: document.getElementById('categoria').value,
    precio: parseFloat(document.getElementById('precio').value),
    stock: parseInt(document.getElementById('stock').value),
    descripcion: document.getElementById('descripcion').value
  };

  const isEditing = productIdInput.value !== '';

  try {
    let response;
    if (isEditing) {
      response = await fetch(`${API_URL}/${productIdInput.value}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto)
      });
    } else {
      response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto)
      });
    }

    if (!response.ok) throw new Error('Error en la operación');

    const result = await response.json();
    mostrarMensaje(result.message, 'success');
    limpiarFormulario();
    cargarProductos();
  } catch (error) {
    mostrarMensaje('Error: ' + error.message, 'error');
  }
}

function editarProducto(id) {
  const producto = productos.find(p => p.id === id);
  if (!producto) return;

  productIdInput.value = producto.id;
  document.getElementById('nombre').value = producto.nombre;
  document.getElementById('categoria').value = producto.categoria;
  document.getElementById('precio').value = producto.precio;
  document.getElementById('stock').value = producto.stock;
  document.getElementById('descripcion').value = producto.descripcion || '';

  formTitle.textContent = 'Editar Producto';
  submitBtn.textContent = 'Actualizar Producto';

  // Scroll al formulario
  productForm.scrollIntoView({ behavior: 'smooth' });
}

async function eliminarProducto(id) {
  if (!confirm('¿Estás seguro de que quieres eliminar este producto?')) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) throw new Error('Error al eliminar producto');

    const result = await response.json();
    mostrarMensaje(result.message, 'success');
    cargarProductos();
  } catch (error) {
    mostrarMensaje('Error: ' + error.message, 'error');
  }
}

function filtrarProductos() {
  const termino = searchInput.value.toLowerCase();
  const productosFiltrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(termino) ||
    producto.categoria.toLowerCase().includes(termino) ||
    (producto.descripcion && producto.descripcion.toLowerCase().includes(termino))
  );
  mostrarProductos(productosFiltrados);
}

function limpiarFormulario() {
  productForm.reset();
  productIdInput.value = '';
  formTitle.textContent = 'Agregar Nuevo Producto';
  submitBtn.textContent = 'Agregar Producto';
}

function mostrarMensaje(mensaje, tipo) {
  messageDiv.textContent = mensaje;
  messageDiv.className = `message ${tipo}`;
  messageDiv.style.display = 'block';

  setTimeout(() => {
    messageDiv.style.display = 'none';
  }, 5000);
}