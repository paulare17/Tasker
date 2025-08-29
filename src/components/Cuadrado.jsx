import {useState} from "react"

export default function Cuadrado(){
const [color, setColor] = useState()

    return(
        <div className="quadrat" style={{background: `${color}`}}
        onMouseEnter={()=> setColor("blue")}
        onMouseLeave={()=> setColor("gray")}
        >

        </div>
    )
}