import { useAuth } from "./contexts/AuthContext";
import { Home } from "./components/pages/home/Home";
import { Login } from "./components/pages/login/Login";
import { Navigate, Route, Routes } from 'react-router-dom';
import { RutaPrivada } from './routes/RutaPrivada';
import { CrearProducto } from "./components/pages/crearproducto/CrearProducto";
import { EditarProducto } from "./components/pages/editarproducto/EditarProducto";

function App() {

  const { usuario } = useAuth()   // la app tiene acceso a authcontext

  return (
    <Routes>
      <Route path='/' element={<Navigate to="/home" replace />} />

      <Route path='/login' element={usuario ? <Navigate to="/home" replace /> : <Login />} />

      <Route element={<RutaPrivada />}>
        <Route path='/home' element={<Home />} />
        <Route path='/crear-producto' element={<CrearProducto />} />
        <Route path='/editar-producto/:id' element={<EditarProducto />} />
      </Route>
    </Routes>
  )
}
export default App