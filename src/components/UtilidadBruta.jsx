import React, { useState } from "react";
import "../styles/utilidadBruta.css"

const formato = (valor) => {
    return new Intl.NumberFormat("es-DO", {
        style: "currency",
        currency: "DOP",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor || 0)
};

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

    const bloquearSignos = (e) => {
        const teclasBloqueadas = ["e", "E", "+", "-", "=", "/", "*", "%", "(", ")"];
        if (teclasBloqueadas.includes(e.key)) {
            e.preventDefault(); 
        }
    };

    return(
        <div className="container">
            <article className="articulos">
                <h3>Utilidad Bruta</h3>
                
                <input 
                type="number"
                placeholder="Ganancias Ventas"
                name="ventas"
                value={valores.ventas}
                onChange={manejoValores}
                onKeyDown={bloquearSignos}
                />

                <input 
                type="number"
                placeholder="Precio Producción"
                name="costo"
                value={valores.costo}
                onChange={manejoValores}
                onKeyDown={bloquearSignos}
                />

                <h4>La utilidad bruta es de: {formato(valores.resultado)}</h4>

                <button className="boton-envio" onClick={obtenerUtilidad}>Obtener</button>
            </article>
        </div>
    )
}

export default UtilidadBruta;