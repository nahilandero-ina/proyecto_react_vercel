import React, { useState } from 'react'
import "./login.css"
import { useAuth } from '../../../contexts/AuthContext'

export const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [nombre, setNombre] = useState("")
    const [modo, setModo] = useState('login')

    const { login, registro } = useAuth()   // una buena práctica

    const esRegistro = modo === 'registro'

    const cambiarModo = (nuevoModo) => {
        console.log(nuevoModo);
        setModo(nuevoModo)
    }

    return (
        <div className='login'>
            <div className='login-card'>

                <h1 className='titulo'>Catálogo plantas</h1>
                <p className="login-sub">Descubrí, guardá y cuidá tus plantas favoritas</p>

                {
                    esRegistro && (
                        <label>
                            Nombre
                            <input
                                type="text"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                placeholder="Tu nombre"
                                required
                            />
                        </label>
                    )
                }

                <label>
                    Email
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nombre@mail.com"
                        required
                    />
                </label>

                <label>
                    Contraseña
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="******"
                        required
                    />
                </label>


                {
                    esRegistro ? (
                        <button onClick={() => registro(nombre, email, password)}>Registrarte</button>

                    ) : (
                        <button onClick={() => login(email, password)}>Entrar</button>
                    )
                }

                {
                    esRegistro ? (
                        <button className="secondary" onClick={() => cambiarModo("login")}>¿Querés ingresar a tu cuenta?</button>
                    ) : (
                        <button className="secondary" onClick={() => cambiarModo("registro")}>¿Querés crear una cuenta?</button>
                    )
                }
            </div>
        </div>
    )
}