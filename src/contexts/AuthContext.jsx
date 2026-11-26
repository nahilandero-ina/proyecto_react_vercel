import { createContext, useContext, useState } from "react";
export const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {

    const [usuario, setUsuario] = useState(null)

    const consultarBase = async () => {
        const response = await fetch("https://6ad158d4addc5b5cb142f768.mockapi.io/usuarios")
        const data = await response.json()
        return data
    }

    const login = async (email, password) => {

        const usuarios = await consultarBase()

        const encontrado = usuarios.find(user => user.email === email && user.password === password)

        if (encontrado) {
            console.log("Login exitoso");
            setUsuario(encontrado)
        } else {
            setUsuario(null)
            console.log("datos incorrectos");
        }
    }

    const registro = async (nombre, email, password) => {

        const body = {
            nombre, email, password
        }

        const response = await fetch("https://6ad158d4addc5b5cb142f768.mockapi.io/usuarios", {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        })
        const nuevoUsuario = await response.json()

        setUsuario(nuevoUsuario)
        return nuevoUsuario
    }

    const logout = () => {
        setUsuario(null)
    }

    const esAdmin = usuario?.admin === true || usuario?.admin === "true"

    return (
        <AuthContext.Provider value={{ login, usuario, logout, registro, esAdmin }}>
            {children}
        </AuthContext.Provider>
    )
}