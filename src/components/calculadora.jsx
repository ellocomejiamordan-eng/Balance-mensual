import { useState } from "react";
import "../styles/calculadora.css"

function Calculadora(){

    const [activo, setActivo] = useState(false)

    const [gastos, setGastos] = useState({
        renta: "",
        nominaEmpleados: "",
        electricidad: "",
        agua: "",
        comisiones: "",
        prestamos: "",
        impuestos: "",
        costosProduccion: "",
        gananciaNeta: "",
    })

    const [ingresos, setIngresos] = useState({
        ingresosVentas: "",
        interesesDividendos: "",
        ingresosServicios: "",
        ingresosAlquiler: "",
        ingresosExtras: "",
        gananciaUtilidad: "",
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
                        Number(gastos.costosProduccion) +
                        Number(gastos.electricidad) +
                        Number(gastos.impuestos) +
                        Number(gastos.nominaEmpleados) +
                        Number(gastos.prestamos) +
                        Number(gastos.renta);

    const gananciaTotal = Number(ingresos.ingresosAlquiler) +
                        Number(ingresos.ingresosExtras) +
                        Number(ingresos.ingresosServicios) +
                        Number(ingresos.ingresosVentas) +
                        Number(ingresos.interesesDividendos);

    const utilidadBruta = Number(ingresos.ingresosVentas) - Number(gastos.costosProduccion)

    const margenBruto = Number((utilidadBruta / Number(ingresos.ingresosVentas)).toFixed(2)) * 100

    const costosFijos = Number(gastos.renta) + Number(gastos.nominaEmpleados) + Number(gastos.prestamos)
    const costovariable = Number(gastos.costosProduccion) + Number(gastos.comisiones) 
    const ventas = Number(ingresos.ingresosVentas) 

    const margenContribucion = (ventas - costovariable) / ventas

    const puntoEquilibrio = margenContribucion > 0 ? costosFijos / margenContribucion : 0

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

        setActivo(true)
    }

    //desarrollar el ROI

    return(
        <div className="espacio">
            <div className="contenedor">
                <article className="articulo">

                    <h3>Gastos</h3>

                    <input 
                    type="text"
                    placeholder="Costo de producción"
                    name="costosProduccion"
                    value={gastos.costosProduccion}
                    onChange={manejoGastos}
                    />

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
                    placeholder="Ganancia de utilidad o producción"
                    name="gananciaUtilidad"
                    value={ingresos.gananciaUtilidad}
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
                <article className="articulo-3">
                    <div>
                        <h3>Balance Total</h3>
                    </div>
                    <div className="informacion">
                        <h3>Ganancias y gastos</h3>
                        <h4>Las ganancias son: {gananciaTotal}</h4>
                        <h4>Gastos total: {activo ? totalGastos : 0}</h4>
                        <h4>Ganancia neta es de: { activo ? gastos.gananciaNeta : 0 }</h4>
                    </div>
                    <div className="informacion">
                        <h3>Informcación del producto</h3>
                        <h4>El margen bruto es: {margenBruto > 0 ? margenBruto : 0}%</h4>
                        <h4>La utilidad bruta (ganancia del producto) es: {activo ? utilidadBruta : 0}</h4>
                    </div>
                    <div className="informacion">
                        <h3>Información del negocio</h3>
                        <h4>El margen neto es: {ingresos.margenNeto > 1 ? ingresos.margenNeto : 0}%</h4>
                        <h4>El punto de equilibrio es: {puntoEquilibrio}$</h4>
                    </div>
                    <button onClick={ejecutar}>Neta</button>
                </article>
        </div>
    )
}

export default Calculadora;