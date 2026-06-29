import { useState } from 'react';

function FormRegistro({ onSuccess, onCambiarALogin }) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({});
  const [errorServer, setErrorServer] = useState('');

  const validar = (campo, valor) => {
    let mensaje = '';
    if (campo === 'nombre' && valor.length < 2) {
      mensaje = 'El nombre debe tener al menos 2 caracteres';
    }
    if (campo === 'correo') {
      const tieneArroba = valor.includes('@');
      const tienePuntoDespues = valor.includes('.', valor.indexOf('@') + 1);
      if (!tieneArroba || !tienePuntoDespues) {
        mensaje = 'Correo inválido';
      }
    }
    if (campo === 'password' && valor.length < 6) {
      mensaje = 'La contraseña debe tener al menos 6 caracteres';
    }
    return mensaje;
  };

  const handleChangeNombre = (e) => {
    const val = e.target.value;
    setNombre(val);
    setErrores((prev) => ({ ...prev, nombre: validar('nombre', val) }));
  };

  const handleChangeCorreo = (e) => {
    const val = e.target.value;
    setCorreo(val);
    setErrores((prev) => ({ ...prev, correo: validar('correo', val) }));
  };

  const handleChangePassword = (e) => {
    const val = e.target.value;
    setPassword(val);
    setErrores((prev) => ({ ...prev, password: validar('password', val) }));
  };

  const hayErrores = Object.values(errores).some((e) => e !== '')
    || nombre === '' || correo === '' || password === '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServer('');
    try {
      const response = await fetch('http://localhost:3001/api/auth/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, correo, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorServer(data.error || 'Error al registrarse');
        return;
      }
      onSuccess({ token: data.token, usuario: data.usuario });
    } catch (err) {
      setErrorServer('Error de conexión con el servidor');
    }
  };

  return (
    <div>
      <h2>Registro</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nombre</label>
          <input type="text" value={nombre} onChange={handleChangeNombre} />
          {errores.nombre && <span className="error">{errores.nombre}</span>}
        </div>
        <div className="form-group">
          <label>Correo</label>
          <input type="email" value={correo} onChange={handleChangeCorreo} />
          {errores.correo && <span className="error">{errores.correo}</span>}
        </div>
        <div className="form-group">
          <label>Contraseña</label>
          <input type="password" value={password} onChange={handleChangePassword} />
          {errores.password && <span className="error">{errores.password}</span>}
        </div>
        {errorServer && <p className="error">{errorServer}</p>}
        <button className="btn" type="submit" disabled={hayErrores}>
          Registrarse
        </button>
      </form>
      <div className="link-container">
        <span className="link" onClick={onCambiarALogin}>
          ¿Ya tienes cuenta? Inicia sesión
        </span>
      </div>
    </div>
  );
}

export default FormRegistro;
