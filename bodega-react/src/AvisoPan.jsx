import { useState } from 'react';

function AvisoPan() {
  // Estado para mostrar u ocultar el aviso
  const [mostrar, setMostrar] = useState(true);

  if (!mostrar) return null; // Si se cierra, no renderiza nada

  return (
    <div style={{
      backgroundColor: '#ffe600', // Color de la reja/oferta de su CSS
      color: '#17134a', // Color del texto
      padding: '10px',
      textAlign: 'center',
      fontWeight: 'bold',
      borderRadius: '8px',
      margin: '10px 0'
    }}>
      <p>🍞 ¡Atención vecinos! Hoy tenemos el pan más fresco y calientito de la zona. 🍞</p>
      <button
        onClick={() => setMostrar(false)}
        style={{
          marginTop: '5px',
          padding: '5px 10px',
          cursor: 'pointer',
          backgroundColor: '#17134a',
          color: 'white',
          border: 'none',
          borderRadius: '4px'
        }}
      >
        Cerrar Aviso
      </button>
    </div>
  );
}

export default AvisoPan;