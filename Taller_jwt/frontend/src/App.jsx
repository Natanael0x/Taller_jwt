import { useState, useEffect } from 'react';
import FormRegistro from './components/FormRegistro';
import FormLogin from './components/FormLogin';
import DatosProtegidos from './components/DatosProtegidos';
import TareasView from './components/TareasView';

function App() {
  const [vista, setVista] = useState('login');
  const [token, setToken] = useState(null);
  const [nombre, setNombre] = useState('');

  useEffect(() => {
    const tokenGuardado = localStorage.getItem('token');
    const nombreGuardado = localStorage.getItem('nombre');
    if (tokenGuardado && nombreGuardado) {
      setToken(tokenGuardado);
      setNombre(nombreGuardado);
      setVista('datos');
    }
  }, []);

  const manejarRegistroExitoso = (datos) => {
    console.log("=== [TOKEN RECIBIDO DEL SERVIDOR] ===");
    console.log("Token:", datos.token);
    console.log("=====================================");
    localStorage.setItem('token', datos.token);
    localStorage.setItem('nombre', datos.usuario.nombre);
    setToken(datos.token);
    setNombre(datos.usuario.nombre);
    setVista('datos');
  };

  const manejarLoginExitoso = (datos) => {
    console.log("=== [TOKEN RECIBIDO DEL SERVIDOR] ===");
    console.log("Token:", datos.token);
    console.log("=====================================");
    localStorage.setItem('token', datos.token);
    localStorage.setItem('nombre', datos.usuario.nombre);
    setToken(datos.token);
    setNombre(datos.usuario.nombre);
    setVista('datos');
  };

  const cerrarSesion = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('nombre');
    setToken(null);
    setNombre('');
    setVista('login');
  };

  return (
    <div className="container">
      <h1>Sistema de Autenticación JWT</h1>
      {vista === 'registro' && (
        <FormRegistro
          onSuccess={manejarRegistroExitoso}
          onCambiarALogin={() => setVista('login')}
        />
      )}
      {vista === 'login' && (
        <FormLogin
          onSuccess={manejarLoginExitoso}
          onCambiarARegistro={() => setVista('registro')}
        />
      )}
      {vista === 'datos' && (
        <DatosProtegidos
          token={token}
          nombre={nombre}
          onIrATareas={() => setVista('tareas')}
          onCerrarSesion={cerrarSesion}
        />
      )}
      {vista === 'tareas' && (
        <TareasView
          token={token}
          onVolver={() => setVista('datos')}
        />
      )}
    </div>
  );
}

export default App;
