import React, { useState, useEffect, useMemo } from 'react';
import Planeta from './Planeta';
import Bitacora from './Bitacora';
import './App.css';

function App() {
  const [distancia, setDistancia] = useState(0);
  const [combustible, setCombustible] = useState(100);
  const [estadoNave, setEstadoNave] = useState("En órbita");
  const [planetasVisitados, setPlanetasVisitados] = useState([]);

  // Efecto de montaje y simulación de vuelo
  useEffect(() => {
    console.log("¡El panel de control está listo!");

    const intervalo = setInterval(() => {
      setCombustible(prev => prev > 0 ? prev - 1 : 0);
      setDistancia(prev => prev + 10);
    }, 1000);

    return () => {
      clearInterval(intervalo);
      console.log("El panel de control se ha apagado.");
    };
  }, []);

  // Efecto para cambios en combustible
  useEffect(() => {
    console.log("¡Combustible actualizado!");
  }, [combustible]);

  // Mensaje de estado memoizado
  const mensajeEstado = useMemo(() => {
    return `Estado: ${estadoNave}`;
  }, [estadoNave]);

  const handleAterrizar = () => {
    setEstadoNave("Aterrizando");
    const nombrePlaneta = `Planeta-${planetasVisitados.length + 1}`;
    setPlanetasVisitados(prev => [...prev, nombrePlaneta]);
    
    setTimeout(() => {
      setEstadoNave("En superficie");
    }, 2000);
  };

  return (
    <div className="app">
      <h1>🚀 Panel de Control - Explorador Espacial</h1>
      
      <div className="panel-control">
        <div className="indicadores">
          <div className="indicador">
            <span>📏 Distancia:</span>
            <span>{distancia} km</span>
          </div>
          <div className="indicador">
            <span>⛽ Combustible:</span>
            <span>{combustible}%</span>
          </div>
          <div className="indicador">
            <span>🛸 {mensajeEstado}</span>
          </div>
        </div>
        
        <button 
          className="btn-aterrizar" 
          onClick={handleAterrizar}
          disabled={combustible === 0}
        >
          🌍 Aterrizar
        </button>
      </div>

      <div className="planetas-visitados">
        <h2>🪐 Planetas Visitados</h2>
        <div className="lista-planetas">
          {planetasVisitados.map((planeta, index) => (
            <Planeta key={index} nombre={planeta} />
          ))}
        </div>
      </div>

      <Bitacora />
    </div>
  );
}

export default App;