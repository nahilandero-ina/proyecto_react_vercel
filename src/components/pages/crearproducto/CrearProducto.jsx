import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Navbar } from '../../NavBar'
import './crearproducto.css'

export const CrearProducto = () => {

    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [precio, setPrecio] = useState("")
    const [imagen, setImagen] = useState("")
    const [error, setError] = useState("")
    const [enviando, setEnviando] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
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

            const response = await fetch("https://6ad158d4addc5b5cb142f768.mockapi.io/productos", {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(producto)
            })

            if (!response.ok) throw new Error("No se pudo crear la planta")

            navigate('/home')

        } catch (error) {
            setError(error.message)
        } finally {
            setEnviando(false)
        }
    }

    return (
        <>
            <Navbar />

            <div className="crear-producto">

                <h1>Nueva planta</h1>

                <form className="crear-producto-card" onSubmit={handleSubmit}>

                    <label>
                        Nombre
                        <input
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Nombre de la planta"
                            required
                        />
                    </label>

                    <label>
                        Descripción
                        <textarea
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            placeholder="Cuidados de la planta"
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
                            placeholder="Precio"
                            required
                        />
                    </label>

                    <label>
                        Imagen
                        <input
                            type="url"
                            value={imagen}
                            onChange={(e) => setImagen(e.target.value)}
                            placeholder="Link de la imagen"
                            required
                        />
                    </label>

                    <button type="submit" disabled={enviando}>
                        {enviando ? "Guardando..." : "Crear planta"}
                    </button>

                    {error && <p className="crear-producto-error">{error}</p>}

                    <Link to="/home">Cancelar</Link>

                </form>

            </div>
        </>
    )
}