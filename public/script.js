const API_BASE_URL = `${window.location.origin}/api`;
const PRODUCTOS_URL = `${API_BASE_URL}/productos`;

let productos = [];

const productForm = document.getElementById('productForm');
const productsBody = document.getElementById('productsBody');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const stockFilter = document.getElementById('stockFilter');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');
const messageDiv = document.getElementById('message');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const productIdInput = document.getElementById('productId');
const totalProductos = document.getElementById('totalProductos');
const valorInventario = document.getElementById('valorInventario');
const stockBajo = document.getElementById('stockBajo');
const sinStock = document.getElementById('sinStock');
const resultsSummary = document.getElementById('resultsSummary');
const emptyState = document.getElementById('emptyState');
const apiStatus = document.getElementById('apiStatus');

document.addEventListener('DOMContentLoaded', inicializarApp);
productForm.addEventListener('submit', manejarSubmit);
cancelBtn.addEventListener('click', limpiarFormulario);
searchInput.addEventListener('input', cargarProductos);
categoryFilter.addEventListener('change', cargarProductos);
stockFilter.addEventListener('change', cargarProductos);
clearFiltersBtn.addEventListener('click', limpiarFiltros);

async function inicializarApp() {
  await verificarApi();
  await cargarProductos();
}

async function verificarApi() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
      throw new Error('No disponible');
    }

    apiStatus.textContent = 'API conectada';
    apiStatus.classList.add('status-pill-ok');
  } catch (error) {
    apiStatus.textContent = 'API sin respuesta';
    apiStatus.classList.add('status-pill-error');
  }
}

function obtenerFiltrosActivos() {
  const params = new URLSearchParams();

  if (searchInput.value.trim()) {
    params.set('q', searchInput.value.trim());
  }

  if (categoryFilter.value) {
    params.set('categoria', categoryFilter.value);
  }

  if (stockFilter.value) {
    params.set('stock', stockFilter.value);
  }

  return params;
}

async function cargarProductos() {
  try {
    const params = obtenerFiltrosActivos();
    const url = params.toString() ? `${PRODUCTOS_URL}?${params.toString()}` : PRODUCTOS_URL;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('No se pudo cargar el inventario.');
    }

    productos = await response.json();
    mostrarProductos(productos);
    actualizarResumen(productos);
  } catch (error) {
    mostrarProductos([]);
    actualizarResumen([]);
    mostrarMensaje(`Error al cargar productos: ${error.message}`, 'error');
  }
}

function obtenerEstadoStock(stock) {
  if (stock === 0) {
    return { texto: 'Agotado', clase: 'badge-out' };
  }

  if (stock <= 5) {
    return { texto: 'Stock bajo', clase: 'badge-low' };
  }

  return { texto: 'Disponible', clase: 'badge-ok' };
}

function mostrarProductos(listaProductos) {
  productsBody.innerHTML = '';

  if (listaProductos.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  listaProductos.forEach((producto) => {
    const estado = obtenerEstadoStock(Number(producto.stock));
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${producto.id}</td>
      <td>${producto.nombre}</td>
      <td>${producto.categoria}</td>
      <td>${formatearMoneda(producto.precio)}</td>
      <td>${producto.stock}</td>
      <td><span class="stock-badge ${estado.clase}">${estado.texto}</span></td>
      <td>${producto.descripcion || '-'}</td>
      <td>${formatearFecha(producto.fecha_registro)}</td>
      <td class="actions-cell">
        <button class="btn btn-edit" type="button" onclick="editarProducto(${producto.id})">Editar</button>
        <button class="btn btn-delete" type="button" onclick="eliminarProducto(${producto.id})">Eliminar</button>
      </td>
    `;

    productsBody.appendChild(row);
  });
}

function actualizarResumen(listaProductos) {
  const total = listaProductos.length;
  const valor = listaProductos.reduce((acc, producto) => acc + Number(producto.precio) * Number(producto.stock), 0);
  const bajos = listaProductos.filter((producto) => Number(producto.stock) > 0 && Number(producto.stock) <= 5).length;
  const agotados = listaProductos.filter((producto) => Number(producto.stock) === 0).length;

  totalProductos.textContent = String(total);
  valorInventario.textContent = formatearMoneda(valor);
  stockBajo.textContent = String(bajos);
  sinStock.textContent = String(agotados);

  if (total === 0) {
    resultsSummary.textContent = 'No hay coincidencias con los filtros aplicados.';
    return;
  }

  resultsSummary.textContent = `Mostrando ${total} producto(s) con los filtros actuales.`;
}

async function manejarSubmit(event) {
  event.preventDefault();

  const producto = {
    nombre: document.getElementById('nombre').value.trim(),
    categoria: document.getElementById('categoria').value,
    precio: Number.parseFloat(document.getElementById('precio').value),
    stock: Number.parseInt(document.getElementById('stock').value, 10),
    descripcion: document.getElementById('descripcion').value.trim()
  };

  const isEditing = productIdInput.value !== '';

  try {
    const response = await fetch(isEditing ? `${PRODUCTOS_URL}/${productIdInput.value}` : PRODUCTOS_URL, {
      method: isEditing ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(producto)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'No se pudo completar la operacion.');
    }

    mostrarMensaje(result.message, 'success');
    limpiarFormulario();
    await cargarProductos();
  } catch (error) {
    mostrarMensaje(`Error: ${error.message}`, 'error');
  }
}

function editarProducto(id) {
  const producto = productos.find((item) => item.id === id);
  if (!producto) {
    mostrarMensaje('No se encontro el producto para editar.', 'error');
    return;
  }

  productIdInput.value = producto.id;
  document.getElementById('nombre').value = producto.nombre;
  document.getElementById('categoria').value = producto.categoria;
  document.getElementById('precio').value = producto.precio;
  document.getElementById('stock').value = producto.stock;
  document.getElementById('descripcion').value = producto.descripcion || '';

  formTitle.textContent = 'Editar producto';
  submitBtn.textContent = 'Actualizar producto';
  productForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function eliminarProducto(id) {
  if (!window.confirm('Estas seguro de que quieres eliminar este producto?')) {
    return;
  }

  try {
    const response = await fetch(`${PRODUCTOS_URL}/${id}`, { method: 'DELETE' });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'No se pudo eliminar el producto.');
    }

    mostrarMensaje(result.message, 'success');
    await cargarProductos();
  } catch (error) {
    mostrarMensaje(`Error: ${error.message}`, 'error');
  }
}

function limpiarFormulario() {
  productForm.reset();
  productIdInput.value = '';
  formTitle.textContent = 'Agregar nuevo producto';
  submitBtn.textContent = 'Agregar producto';
}

function limpiarFiltros() {
  searchInput.value = '';
  categoryFilter.value = '';
  stockFilter.value = '';
  cargarProductos();
}

function mostrarMensaje(mensaje, tipo) {
  messageDiv.textContent = mensaje;
  messageDiv.className = `message ${tipo}`;
  messageDiv.style.display = 'block';

  window.clearTimeout(mostrarMensaje.timeoutId);
  mostrarMensaje.timeoutId = window.setTimeout(() => {
    messageDiv.style.display = 'none';
  }, 5000);
}

function formatearMoneda(valor) {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'USD'
  }).format(Number(valor) || 0);
}

function formatearFecha(valor) {
  if (!valor) {
    return '-';
  }

  return new Intl.DateTimeFormat('es-PE', {
    dateStyle: 'medium'
  }).format(new Date(valor));
}

window.editarProducto = editarProducto;
window.eliminarProducto = eliminarProducto;
