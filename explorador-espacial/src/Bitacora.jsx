import React, { useState, useEffect, useRef } from 'react';

function Bitacora() {
  const [planetas, setPlanetas] = useState(
    JSON.parse(localStorage.getItem('planetas')) || []
  );
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imagen, setImagen] = useState(null);
  const [editando, setEditando] = useState(null);
  const inputImagenRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('planetas', JSON.stringify(planetas));
  }, [planetas]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const planetaData = {
      nombre,
      descripcion,
      imagen: imagen ? URL.createObjectURL(imagen) : null,
    };

    if (editando !== null) {
      const nuevosplanetas = [...planetas];
      nuevosplanetas[editando] = planetaData;
      setPlanetas(nuevosplanetas);
      setEditando(null);
    } else {
      setPlanetas([...planetas, planetaData]);
    }

    setNombre('');
    setDescripcion('');
    setImagen(null);
    if (inputImagenRef.current) {
      inputImagenRef.current.value = '';
    }
  };

  const handleEdit = (index) => {
    const planeta = planetas[index];
    setNombre(planeta.nombre);
    setDescripcion(planeta.descripcion);
    setEditando(index);
  };

  const handleDelete = (index) => {
    const nuevosPlanetas = [...planetas];
    nuevosPlanetas.splice(index, 1);
    setPlanetas(nuevosPlanetas);
  };

  return (
    <div className="bitacora">
      <h2>📖 Bitácora de Exploración</h2>

      <form onSubmit={handleSubmit} className="formulario-planeta">
        <input
          type="text"
          placeholder="Nombre del planeta"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <textarea
          placeholder="Descripción del planeta"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          required
          rows="4"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImagen(e.target.files[0])}
          ref={inputImagenRef}
        />
        <button type="submit">
          {editando !== null ? '✏️ Actualizar' : '💾 Guardar'}
        </button>
        {editando !== null && (
          <button type="button" onClick={() => {
            setEditando(null);
            setNombre('');
            setDescripcion('');
            setImagen(null);
            if (inputImagenRef.current) inputImagenRef.current.value = '';
          }}>
            ❌ Cancelar
          </button>
        )}
      </form>

      <div className="planetas-registrados">
        <h3>🌌 Planetas Registrados ({planetas.length})</h3>
        <div className="grid-planetas">
          {planetas.map((planeta, index) => (
            <div key={index} className="tarjeta-planeta">
              <h4>{planeta.nombre}</h4>
              <p>{planeta.descripcion}</p>
              {planeta.imagen && (
                <img 
                  src={planeta.imagen} 
                  alt={planeta.nombre}
                  className="imagen-planeta"
                />
              )}
              <div className="botones-planeta">
                <button onClick={() => handleEdit(index)}>✏️ Editar</button>
                <button onClick={() => handleDelete(index)}>🗑️ Eliminar</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Bitacora;