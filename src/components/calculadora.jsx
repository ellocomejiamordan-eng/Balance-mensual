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
        gananciaNeta: "",
    })

    const [ingresos, setIngresos] = useState({
        ingresosVentas: "",
        interesesDividendos: "",
        ingresosServicios: "",
        ingresosAlquiler: "",
        ingresosExtras: "",
        margenNeto: ""
    })

    const manejoGastos = (e)=> {
        const { name, value } = e.target

        setGastos((prevGastos)=> ({...prevGastos, [name]: value}))
    }

    const manejoIngresos = (e)=> {
        const {name, value} = e.target

        setIngresos((prevIngresos)=> ({...prevIngresos, [name]: value}))
    }

    //Valores Globales 
    const totalGastos = Number(gastos.agua) +
                        Number(gastos.comisiones) +
                        Number(gastos.costosUtilidad) +
                        Number(gastos.electricidad) +
                        Number(gastos.gastosVariables) +
                        Number(gastos.impuestos) +
                        Number(gastos.nominaEmpleados) +
                        Number(gastos.prestamos) +
                        Number(gastos.renta);

    const gananciaTotal = Number(ingresos.ingresosAlquiler) +
                        Number(ingresos.ingresosExtras) +
                        Number(ingresos.ingresosServicios) +
                        Number(ingresos.ingresosVentas) +
                        Number(ingresos.interesesDividendos);

    const ejecutar = ()=> {
        const valorTotal = gananciaTotal - totalGastos;

        const nuevoMargen = Number(((valorTotal/gananciaTotal) * 100).toFixed(2))

        setIngresos((prevIngresos)=> ({
            ...prevIngresos, 
            margenNeto: nuevoMargen
        }))

        setGastos((prevGastos)=> ({
            ...prevGastos,
             gananciaNeta: valorTotal
        }))
    }

    const margenNeto = ()=> {
        setIngresos((prevIngresos)=> ({...prevIngresos, margenNeto: Number(((gastos.gananciaNeta/gananciaTotal) * 100).toFixed(2))}))
    }

    const gananciaNeta = ()=> {
        setGastos((prevGastos)=> ({...prevGastos, gananciaNeta: gananciaTotal - totalGastos}))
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

            <article className="articulo-3">
                <h4>Ganancia neta es de: {gastos.gananciaNeta}</h4>
                <h4>El margen neto es: {ingresos.margenNeto}%</h4>
                <button onClick={ejecutar}>Neta</button>
            </article>
        </div>
    )
}

export default Calculadora;