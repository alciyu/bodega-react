import { useState } from "react";

function Producto({ foto ,nombre, precio}) {
    const [cantidad, setcantidad ] = useState(0);
    return (
        <article className="producto">
            <span className="foto">{foto}</span>
            <h3>{nombre}</h3>
            <p className="categoria">Panadería</p>
            <p className="precio">{precio}</p>
        <div className="cantidad">
            <button onClick={() => setcantidad(cantidad+1)}>+</button>
            <span>{cantidad}</span>
            </div>
            <p className="subtotal"> SubTotal: S/ {(precio*cantidad).toFixed(2)}</p>

        
        
        </article>


    );
}

export default Producto;