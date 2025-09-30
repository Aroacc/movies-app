import { useState, useEffect } from "react";
// import './App.css';
function Buttons(){
    const [numero, setNumero] = useState(0);

    useEffect(() => {
    },  [numero]);
    return(
        <div>
            <h1>El numero es: {numero}</h1>
            <button className="btn" onClick={() => setNumero(numero + 1)}>Sumar</button>
            <button className="btnR" onClick={() => setNumero(numero - 1)}>Restar</button>
        </div>
    )
}

export default Buttons;
