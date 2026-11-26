import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// producto llega por props; alEliminar es una función que viene del Home
// y vuelve a pedir la lista de productos
export const TarjetaProducto = ({ producto, alEliminar }) => {

    const { esAdmin } = useAuth()

    const imagen = producto.imagenes?.[0]

    const eliminarProducto = async () => {
        const acepto = confirm(`¿Querés eliminar ${producto.nombre}?`)
        if (!acepto) return

        try {
            const respuesta = await fetch(
                `https://6ad158d4addc5b5cb142f768.mockapi.io/productos/${producto.id}`,
                { method: 'DELETE' }
            )

            if (!respuesta.ok) {
                alert('No se pudo eliminar la planta')
                return
            }

            alEliminar()
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="tarjeta-producto">
            {imagen ? (
                <img src={imagen} alt={producto.nombre} />
            ) : (
                <div className="tarjeta-sin-imagen">Sin imagen</div>
            )}

            <div className="tarjeta-info">
                <h3>{producto.nombre}</h3>
                <p className="tarjeta-descripcion">{producto.descripcion}</p>
                <p className="tarjeta-precio">${producto.precio}</p>

                {esAdmin && (
                    <div className="tarjeta-acciones">
                        <Link to={`/editar-producto/${producto.id}`} className="boton-editar">
                            Editar
                        </Link>
                        <button onClick={eliminarProducto}>Eliminar</button>
                    </div>
                )}
            </div>
        </div>
    )
}