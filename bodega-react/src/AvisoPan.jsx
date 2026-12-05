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
            <p style={{ margin: 0, fontSize: '1.1rem' }}>
        🍞 ¡Atención vecinos de la Bodega Nodi! 🍞 <br />
        Hoy tenemos <b>oferta especial</b> en el pan francés.
      </p> {/* <--- ¡ESTA ETIQUETA FALTABA! */}

      <button 
        onClick={() => setMostrarAviso(false)}
        style={{
          position: 'absolute',
          top: '5px',
          right: '10px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontSize: '18px',
          color: '#17134a'
        }}
      >
        ✖
      </button>
    </div>
  );
}

export default AvisoPan;