import { useState } from "react";
import "../styles/calculadora.css"

function Calculadora(){

    const [gastos, setGastos] = useState({
        renta: 0,
        nominaEmpleados: 0,
        electricidad: 0,
        agua: 0,
        comisiones: 0,
        prestamos: 0,
        impuestos: 0,
        costosUtilidad: 0,
        gastosVariables: 0,
    })

    const [ingresos, setIngresos] = useState({
        ingresosVentas: 0,
        interesesDividendos: 0,
        ingresosServicios: 0,
        ingresosAlquiler: 0,
        ingresosExtras: 0
    })

    return(
        <div className="contenedor">
            <article className="articulo">

                <h3>Gastos</h3>

                <input 
                type="text"
                placeholder="Renta"
                name="renta"
                />

                <input 
                type="text"
                placeholder="Nomina de empleados"
                name="nominaEmpleados"
                />

                <input 
                type="text"
                placeholder="Electricidad"
                name="electricidad"
                />

                <input 
                type="text"
                placeholder="Agua"
                name="agua"
                />

                <input 
                type="text"
                placeholder="Comisiones a vendedores"
                name="comisiones"
                />

                <input 
                type="text"
                placeholder="Prestamos"
                name="prestamos"
                />

                <input 
                type="text"
                placeholder="Impuestos"
                name="impuestos"
                />

                <input 
                type="text"
                placeholder="Costo de utilidad"
                name="costosUtilidad"
                />

                <input 
                type="text"
                placeholder="Gastos Variables"
                name="gastosVariables"
                />
            </article>

            <article className="articulo-2">
                <h3>Ingresos</h3>

                <input 
                type="text"
                placeholder="Ingresos de ventas"
                name="ingresosVentas"
                />

                <input 
                type="text"
                placeholder="Intereses o dividendos"
                name="interesesDividendos"
                />

                <input 
                type="text"
                placeholder="Ingresos por servicios"
                name="ingresosServicios"
                />

                <input 
                type="text"
                placeholder="Ingresos por alquiler"
                name="ingresosAlquiler"
                />

                <input 
                type="text"
                placeholder="Ingresos extras"
                name="ingresosExtras"
                />
            </article>
        </div>
    )
}

export default Calculadora;