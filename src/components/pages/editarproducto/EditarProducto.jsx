import React, { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Navbar } from '../../NavBar'
import { useAuth } from '../../../contexts/AuthContext'
import '../editarproducto/editarproducto.css'

export const EditarProducto = () => {

    const { id } = useParams()
    const navigate = useNavigate()
    const { esAdmin } = useAuth()

    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [precio, setPrecio] = useState("")
    const [imagen, setImagen] = useState("")
    const [error, setError] = useState("")
    const [enviando, setEnviando] = useState(false)

    useEffect(() => {
        const traerProducto = async () => {
            try {
                const respuesta = await fetch(`https://6ad158d4addc5b5cb142f768.mockapi.io/productos/${id}`)

                if (!respuesta.ok) {
                    setError("No se encontró la planta")
                    return
                }

                const producto = await respuesta.json()
                setNombre(producto.nombre)
                setDescripcion(producto.descripcion)
                setPrecio(producto.precio)
                setImagen(producto.imagenes?.[0] ?? "")
            } catch (error) {
                setError("Error de conexión con el servidor")
            }
        }
        traerProducto()
    }, [id])

    if (!esAdmin) return <Navigate to="/home" />

    const guardarCambios = async (e) => {
        e.preventDefault()

        const producto = {
            nombre,
            descripcion,
            precio,
            imagenes: [imagen]
        }

        try {
            setEnviando(true)
            setError("")

            const respuesta = await fetch(`https://6ad158d4addc5b5cb142f768.mockapi.io/productos/${id}`, {
                method: "PUT",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(producto)
            })

            if (!respuesta.ok) {
                setError("No se pudo guardar la planta.")
                return
            }

            navigate('/home')

        } catch (error) {
            setError("Error de conexión con el servidor")
        } finally {
            setEnviando(false)
        }
    }

    return (
        <>
            <Navbar />

            <div className="crear-producto">

                <h1>Editar planta</h1>

                <form className="crear-producto-card" onSubmit={guardarCambios}>

                    <label>
                        Nombre
                        <input
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Descripción
                        <textarea
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            rows={4}
                            required
                        />
                    </label>

                    <label>
                        Precio
                        <input
                            type="number"
                            min="1"
                            step="0.01"
                            value={precio}
                            onChange={(e) => setPrecio(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Imagen
                        <input
                            type="url"
                            value={imagen}
                            onChange={(e) => setImagen(e.target.value)}
                            required
                        />
                    </label>

                    {imagen && <img src={imagen} alt={nombre} className="vista-previa" />}

                    <button type="submit" disabled={enviando}>
                        {enviando ? "Guardando..." : "Guardar cambios"}
                    </button>

                    {error && <p className="crear-producto-error">{error}</p>}

                    <Link to="/home">Cancelar</Link>

                </form>

            </div>
        </>
    )
}