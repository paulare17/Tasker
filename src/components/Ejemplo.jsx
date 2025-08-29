import { useState, useEffect } from "react";

function Ejemplo(){
    const [contador, setContador] = useState(0);
    useEffect(()=> { //dos paràmetres:
        console.log("El contador cambió a", contador); //un què vols q faigue

    },[contador]) //cambiante

    return (
        <>
        <h2>El valor de contador es: {contador}</h2>
    <button onClick={()=> setContador(contador+1)}>+</button>
        </>
    )
}

export default Ejemplo;