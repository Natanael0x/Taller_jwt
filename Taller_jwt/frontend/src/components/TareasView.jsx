import { useState, useEffect } from 'react';

const API = 'http://localhost:3001/api';

function TareasView({ token, onVolver }) {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [error, setError] = useState('');

  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };

  const cargarTareas = async () => {
    try {
      const res = await fetch(`${API}/tareas`, { headers });
      const data = await res.json();
      if (res.ok) setTareas(data);
    } catch {
      setError('Error al cargar tareas');
    }
  };

  useEffect(() => { cargarTareas(); }, []);

  const agregarTarea = async (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;
    try {
      const res = await fetch(`${API}/tareas`, {
        method: 'POST', headers, body: JSON.stringify({ titulo }),
      });
      const data = await res.json();
      if (res.ok) { setTareas([...tareas, data]); setTitulo(''); }
      else setError(data.error);
    } catch {
      setError('Error al crear tarea');
    }
  };

  const toggleTarea = async (tarea) => {
    try {
      const res = await fetch(`${API}/tareas/${tarea._id}`, {
        method: 'PUT', headers,
        body: JSON.stringify({ completado: !tarea.completado }),
      });
      const data = await res.json();
      if (res.ok) setTareas(tareas.map(t => t._id === data._id ? data : t));
    } catch {
      setError('Error al actualizar');
    }
  };

  const eliminarTarea = async (id) => {
    try {
      const res = await fetch(`${API}/tareas/${id}`, { method: 'DELETE', headers });
      if (res.ok) setTareas(tareas.filter(t => t._id !== id));
    } catch {
      setError('Error al eliminar');
    }
  };

  return (
    <div>
      <h2>Mis Tareas</h2>

      <form className="tarea-form" onSubmit={agregarTarea}>
        <input value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Nueva tarea..." />
        <button className="btn" type="submit" style={{ width: 'auto', padding: '0.6rem 1rem', marginBottom: 0 }}>
          Agregar
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {tareas.length === 0 && (
        <p style={{ textAlign: 'center', margin: '1rem 0', color: '#888' }}>No hay tareas</p>
      )}

      <ul className="tarea-lista">
        {tareas.map((t) => (
          <li key={t._id} className={`tarea-item ${t.completado ? 'completada' : ''}`}>
            <input type="checkbox" checked={t.completado} onChange={() => toggleTarea(t)} />
            <span className="tarea-titulo">{t.titulo}</span>
            <button className="btn-eliminar" onClick={() => eliminarTarea(t._id)}>✕</button>
          </li>
        ))}
      </ul>

      <button className="btn btn-secondary" onClick={onVolver}>Volver</button>
    </div>
  );
}

export default TareasView;
