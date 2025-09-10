const form = document.getElementById('ingreso');
const btnAgregar = document.querySelector('#btn-agregar');
const btnModificar = document.querySelector('#btn-modificar');
const btnEliminar = document.querySelector('#btn-eliminar');
const tablaBody = document.querySelector('tbody');

async function cargarProductos() {
    try {
        const response = await fetch('http://localhost:3000/productos');
        const productos = await response.json();
        tablaBody.innerHTML = '';
        productos.forEach(producto => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
            <td>${producto.Id}</td>
            <td>${producto.Nombre}</td>
            <td>$${producto.Precio.toFixed(2)}</td>
            `;
            tablaBody.appendChild(fila);
        });
    } catch (error) {
        console.error('Error al cargar los productos', error);
    }
}

document.addEventListener('DOMContentLoaded', cargarProductos);

btnAgregar.addEventListener('click', async () => {
    const id = document.getElementById('Id').value;
    const nombre = document.getElementById('Nombre').value;
    const precio = document.getElementById('Precio').value;

    if (!id || !nombre || !precio) {
        alert('Por favor, ingrese todos los campos');
        return;
    }

    const producto = {
        id: parseInt(id),
        nombre: nombre,
        precio: parseFloat(precio)
    };

    try {
        const response = await fetch('http://localhost:3000/productos', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(producto)
        });
        const resultado = await response.json();
        alert(resultado.mensaje);
        cargarProductos();
    } catch (error) {
        console.error('Error al agregar el producto', error);
        alert('No se pudo agregar el producto');
    }
});

btnModificar.addEventListener('click', async () => {
    const id = document.getElementById('Id').value;
    const nombre = document.getElementById('Nombre').value;
    const precio = document.getElementById('Precio').value;

    if (!id || !nombre || !precio) {
        alert('Ingrese todos los elementos');
        return;
    }

    const producto = {
        nombre: nombre,
        precio: parseFloat(precio)
    };

    try {
        const response = await fetch(`http://localhost:3000/productos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(producto)
        });
        const resultado = await response.json();
        alert(resultado.mensaje);
        cargarProductos();
    } catch (error) {
        console.error('No se modificó el producto', error);
        alert('Error al modificar el producto');
    }
});

btnEliminar.addEventListener('click', async () => {
    const id = document.getElementById('Id').value;

    if (!id) {
        alert('Ingrese el Id del producto a eliminar');
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/productos/${id}`, {
            method: 'DELETE'
        });
        const resultado = await response.json();
        alert(resultado.mensaje);
        cargarProductos();
    } catch (error) {
        console.error('Error al eliminar el producto', error);
        alert('No se pudo eliminar el producto');
    }
});