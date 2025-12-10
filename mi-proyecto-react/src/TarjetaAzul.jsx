function TarjetaAzul() {
  const nombre = "Carlos López";
  const profesion = "Diseñador UX";
  const mensaje = "¡Creatividad y funcionalidad!";

  return (
    <div style={{ 
      border: '2px solid #0066cc', 
      padding: '30px', 
      width: '400px', 
      textAlign: 'center', 
      backgroundColor: 'lightblue',
      borderRadius: '15px'
    }}>
      <h2>{nombre}</h2>
      <h4>{profesion}</h4>
      <p>{mensaje}</p>
    </div>
  );
}

export default TarjetaAzul;