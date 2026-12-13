import React, { useState } from "react";

function Roi (){

    const [activo, setActivo] = useState(false)

    const [valor, setValor] = useState({
        costoDeLaInversion: "",
        ingresosGeneraodos: "",
        resultado: ""
    })

    const manejador = (e)=> {
        const {name, value} = e.target

        setValor((prevValor)=> ({...prevValor, [name]: value}))
    }

    //variables globales
    const costoDeLaInversion = Number(valor.costoDeLaInversion)
    const ingresosGeneraodos = Number(valor.ingresosGeneraodos)
    const gananciaNeta = ingresosGeneraodos - costoDeLaInversion

    const resultadoRoi = ()=> {
        const roi = Number((((ingresosGeneraodos - costoDeLaInversion) / costoDeLaInversion) * 100).toFixed(2))

        setValor((prevValor)=> ({
            ...prevValor,
            resultado: roi
        }))

        setActivo(true)
    }

    return (
        <div>
            <article>
                <h3>Tu ROI</h3>

                <input 
                placeholder="Cuanto Invertiste?"
                value={valor.costoDeLaInversion}
                onChange={manejador}
                name="costoDeLaInversion"
                />

                <input 
                placeholder="Cuanto Ganaste?"
                value={valor.ingresosGeneraodos}
                onChange={manejador}
                name="ingresosGeneraodos"
                />

                <button onClick={resultadoRoi}>
                    Obtener ROI
                </button>

                <h4>El ROI es de: {valor.resultado}%</h4>
                <h4>La ganancia neta es de: {activo ? gananciaNeta : 0}</h4>
            </article>
        </div>
    )
}

export default Roi;