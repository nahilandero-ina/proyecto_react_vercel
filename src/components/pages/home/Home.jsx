import React, { useEffect, useState } from 'react'
import { Navbar } from '../../NavBar'
import { TarjetaProducto } from '../../TarjetaProducto'
import './home.css'

export const Home = () => {

    const [productos, setProductos] = useState([])
    const [error, setError] = useState('')

    const obtenerProductos = async () => {
        try {
            const respuesta = await fetch('https://6ad158d4addc5b5cb142f768.mockapi.io/productos')
            const data = await respuesta.json()
            setProductos(data)
        } catch (error) {
            console.error(error)
            setError('Error al obtener las plantas')
        }
    }

    useEffect(() => {
        obtenerProductos()
    }, [])

    return (
        <>
            <Navbar />
        <div className='home'>
            
            {error && <p className="home-error">{error}</p>}

            <div className="productos">
                {productos.map(producto => (
                    <TarjetaProducto
                        key={producto.id}
                        producto={producto}
                        alEliminar={obtenerProductos}
                    />
                ))}
            </div>
        </div>
        </>
    )
}