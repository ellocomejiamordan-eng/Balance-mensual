import React, { useState } from "react";
import "../styles/calculadorROI.css";

const formato = (valor) => {
    return new Intl.NumberFormat("es-DO", {
        style: "currency",
        currency: "DOP",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor || 0)
};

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
    const costoDeLaInversion = Number(valor.costoDeLaInversion || 0)
    const ingresosGeneraodos = Number(valor.ingresosGeneraodos || 0)
    const gananciaNeta = ingresosGeneraodos - costoDeLaInversion

    const resultadoRoi = ()=> {
        const roi = costoDeLaInversion > 0 
        ? Number((((ingresosGeneraodos - costoDeLaInversion) / costoDeLaInversion) * 100).toFixed(2))
        : 0;

        setValor((prevValor)=> ({
            ...prevValor,
            resultado: roi
        }))

        setActivo(true)
    }

    return (
        <div className="contenedor-ROI">
            <article className="articulo-ROI">
                <h3>Tu ROI</h3>

                <input 
                type="number"
                placeholder="Cuanto Invertiste?"
                value={valor.costoDeLaInversion}
                onChange={manejador}
                name="costoDeLaInversion"
                />

                <input 
                type="number"
                placeholder="Cuanto Ganaste?"
                value={valor.ingresosGeneraodos}
                onChange={manejador}
                name="ingresosGeneraodos"
                />


                <h4>El ROI es de: {valor.resultado}%</h4>
                <h4>La ganancia neta es de: {activo ? formato(gananciaNeta) : 0}</h4>
                <button className="boton-obtener" onClick={resultadoRoi}>
                    Obtener 
                </button>
            </article>
        </div>
    )
}

export default Roi;