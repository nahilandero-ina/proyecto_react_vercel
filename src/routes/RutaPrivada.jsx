import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Navigate, Outlet } from 'react-router-dom'

export const RutaPrivada = () => {

    // ruta privada = NO SE PUEDA ACCEDER SIN ESTAR LOGEADO

    const { usuario } = useAuth()

    if(!usuario) return <Navigate to="/login" replace/>

  return (
    <>
      <Outlet/>
    </>
  )
}