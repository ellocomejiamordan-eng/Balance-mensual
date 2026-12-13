import React, { useState } from "react";

function UtilidadBruta(){

    const [valores, setValores] = useState({
        ventas: "",
        costo: "",
        resultado: ""
    })

    const manejoValores = (e) => {
        const {name, value} = e.target

        setValores((prevValor)=> ({
            ...prevValor, [name]: value
        }))
    }

    const obtenerUtilidad = ()=> {
        const costoTotal = Number(valores.costo)
        const gananciaTota = Number(valores.ventas)
        const utilidadBruta = gananciaTota - costoTotal

        setValores((prevValor)=> ({...prevValor, resultado: utilidadBruta}))
    }

    return(
        <div>
            <article>
                <h3>Utilidad Bruta</h3>
                
                <input 
                placeholder="Ganancias Ventas"
                name="ventas"
                value={valores.ventas}
                onChange={manejoValores}
                />

                <input 
                placeholder="Precio Producción"
                name="costo"
                value={valores.costo}
                onChange={manejoValores}
                />

                <button onClick={obtenerUtilidad}>Obtener</button>

                <h4>La utilidad bruta es de: {valores.resultado}</h4>
            </article>
        </div>
    )
}

export default UtilidadBruta;