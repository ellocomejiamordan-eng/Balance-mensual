import { useState } from "react";
import "../styles/calculadora.css"

function Calculadora(){

    const [gastos, setGastos] = useState({
        renta: "",
        nominaEmpleados: "",
        electricidad: "",
        agua: "",
        comisiones: "",
        prestamos: "",
        impuestos: "",
        costosUtilidad: "",
        gastosVariables: "",
    })

    const [ingresos, setIngresos] = useState({
        ingresosVentas: "",
        interesesDividendos: "",
        ingresosServicios: "",
        ingresosAlquiler: "",
        ingresosExtras: ""
    })

    const manejoGastos = (e)=> {
        const { name, value } = e.target

        setGastos((prevGastos)=> ({...prevGastos, [name]: value}))
    }

    const manejoIngresos = (e)=> {
        const {name, value} = e.target

        setIngresos((prevIngresos)=> ({...prevIngresos, [name]: value}))
    }

    return(
        <div className="contenedor">
            <article className="articulo">

                <h3>Gastos</h3>

                <input 
                type="text"
                placeholder="Renta"
                name="renta"
                value={gastos.renta}
                onChange={manejoGastos}
                />

                <input 
                type="text"
                placeholder="Nomina de empleados"
                name="nominaEmpleados"
                value={gastos.nominaEmpleados}
                onChange={manejoGastos}
                />

                <input 
                type="text"
                placeholder="Electricidad"
                name="electricidad"
                value={gastos.electricidad}
                onChange={manejoGastos}
                />

                <input 
                type="text"
                placeholder="Agua"
                name="agua"
                value={gastos.agua}
                onChange={manejoGastos}
                />

                <input 
                type="text"
                placeholder="Comisiones a vendedores"
                name="comisiones"
                value={gastos.comisiones}
                onChange={manejoGastos}
                />

                <input 
                type="text"
                placeholder="Prestamos"
                name="prestamos"
                value={gastos.prestamos}
                onChange={manejoGastos}
                />

                <input 
                type="text"
                placeholder="Impuestos"
                name="impuestos"
                value={gastos.impuestos}
                onChange={manejoGastos}
                />

                <input 
                type="text"
                placeholder="Costo de utilidad"
                name="costosUtilidad"
                value={gastos.costosUtilidad}
                onChange={manejoGastos}
                />

                <input 
                type="text"
                placeholder="Gastos Variables"
                name="gastosVariables"
                value={gastos.gastosVariables}
                onChange={manejoGastos}
                />
            </article>

            <article className="articulo-2">
                <h3>Ingresos</h3>

                <input 
                type="text"
                placeholder="Ingresos de ventas"
                name="ingresosVentas"
                value={ingresos.ingresosVentas}
                onChange={manejoIngresos}
                />

                <input 
                type="text"
                placeholder="Intereses o dividendos"
                name="interesesDividendos"
                value={ingresos.interesesDividendos}
                onChange={manejoIngresos}
                />

                <input 
                type="text"
                placeholder="Ingresos por servicios"
                name="ingresosServicios"
                value={ingresos.ingresosServicios}
                onChange={manejoIngresos}
                />

                <input 
                type="text"
                placeholder="Ingresos por alquiler"
                name="ingresosAlquiler"
                value={ingresos.ingresosAlquiler}
                onChange={manejoIngresos}
                />

                <input 
                type="text"
                placeholder="Ingresos extras"
                name="ingresosExtras"
                value={ingresos.ingresosExtras}
                onChange={manejoIngresos}
                />
            </article>
        </div>
    )
}

export default Calculadora;