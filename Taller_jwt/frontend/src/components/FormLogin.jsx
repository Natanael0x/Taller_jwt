import { useState } from 'react';

function FormLogin({ onSuccess, onCambiarARegistro }) {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({});
  const [errorServer, setErrorServer] = useState('');

  const validar = (campo, valor) => {
    let mensaje = '';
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
    || correo === '' || password === '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServer('');
    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorServer(data.error || 'Error al iniciar sesión');
        return;
      }
      onSuccess({ token: data.token, usuario: data.usuario });
    } catch (err) {
      setErrorServer('Error de conexión con el servidor');
    }
  };

  return (
    <div>
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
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
          Iniciar sesión
        </button>
      </form>
      <div className="link-container">
        <span className="link" onClick={onCambiarARegistro}>
          ¿No tienes cuenta? Regístrate
        </span>
      </div>
    </div>
  );
}

export default FormLogin;
