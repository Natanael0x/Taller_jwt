import { useState } from 'react';

function DatosProtegidos({ token, nombre, onIrATareas, onCerrarSesion }) {
  const [perfil, setPerfil] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const consultarPerfil = async () => {
    setCargando(true);
    setError('');
    try {
      const res = await fetch('http://localhost:3001/api/usuarios/mi-perfil', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setPerfil(data.usuario);
      else setError(data.error);
    } catch {
      setError('Error de conexión');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div>
      <h2>Bienvenido, {nombre}</h2>

      <button className="btn" onClick={consultarPerfil} disabled={cargando}>
        {cargando ? 'Cargando...' : 'Consultar mi perfil'}
      </button>
      {error && <p className="error">{error}</p>}

      {perfil && (
        <div className="perfil-data">
          <p><strong>ID:</strong> {perfil.id}</p>
          <p><strong>Nombre:</strong> {perfil.nombre}</p>
          <p><strong>Correo:</strong> {perfil.correo}</p>
        </div>
      )}

      <button className="btn" onClick={onIrATareas}>Mis Tareas</button>

      <h3>Token JWT</h3>
      <div className="token-display">{token}</div>

      <button className="btn btn-secondary" onClick={onCerrarSesion}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default DatosProtegidos;
