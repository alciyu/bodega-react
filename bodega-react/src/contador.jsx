import { useState } from "react";

function Contador(){
const [cantidad, setcantidad] = useState(0);
return(
    <div>
<button onClick={() => setcantidad(cantidad + 1)}>+</button>
<span> {cantidad} </span>

    </div>
);


}

export default Contador;