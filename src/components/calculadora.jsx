import { useState } from "react";
import "../styles/calculadora.css"

function Calculadora(){

    const [activo, setActivo] = useState(false)

    const [gastos, setGastos] = useState({
        renta: "",
        nominaEmpleados: "",
        serviciosBasicos: "",
        prestamos: "",
        impuestos: "",
        gananciaNeta: "",
        mercanciaNueva: "",
        otrosGastos: ""
    })

    const [ingresos, setIngresos] = useState({
        ingresosVentas: "",
        ingresosServicios: "",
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

    //Valores Globales 
    const totalGastos = Number(gastos.serviciosBasicos) +
                        Number(gastos.otrosGastos) +
                        Number(gastos.impuestos) +
                        Number(gastos.nominaEmpleados) +
                        Number(gastos.prestamos) +
                        Number(gastos.mercanciaNueva) +
                        Number(gastos.renta);

                       
    const gananciaTotal =  Number(ingresos.ingresosExtras) +
                           Number(ingresos.ingresosServicios) +
                           Number(ingresos.ingresosVentas) 
                            
    //margen neto
    const valorTotal = gananciaTotal - totalGastos;
    const utilidadBruta = Number(ingresos.ingresosVentas  || 0) - Number(gastos.mercanciaNueva || 0)
    const ventas = Number(ingresos.ingresosVentas || 0)

    const margenNeto = ((valorTotal / gananciaTotal) * 100).toFixed(2)
    const margenBruto = ((utilidadBruta / ventas) * 100).toFixed(2) 

    const ejecutar = ()=> {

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
                    placeholder="Renta"
                    name="renta"
                    value={gastos.renta}
                    onChange={manejoGastos}
                    />

                    <input 
                    type="text"
                    placeholder="Compra de mercancia"
                    name="mercanciaNueva"
                    value={gastos.mercanciaNueva}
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
                    placeholder="Luz, agua o internet"
                    name="serviciosBasicos"
                    value={gastos.serviciosBasicos}
                    onChange={manejoGastos}
                    />

                    <input 
                    type="text"
                    placeholder="Pago de prestamos"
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
                    placeholder="Otros gastos"
                    name="otrosGastos"
                    value={gastos.otrosGastos}
                    onChange={manejoGastos}
                    />
                </article>

                <article className="articulo-2">
                    <h3>Ingresos</h3>

                    <input 
                    type="text"
                    placeholder="Ventas del mes"
                    name="ingresosVentas"
                    value={ingresos.ingresosVentas}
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
                    placeholder="Otros Ingresos"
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
                        <h4>Las ganancias son: ${activo ? gananciaTotal : 0}</h4>
                        <h4>Margen neto: {activo ? margenNeto : 0}%</h4>
                        <h4>Margen bruto: {activo ? margenBruto : 0}%</h4>
                        <h4>Gastos total: ${activo ? totalGastos : 0}</h4>
                        <h4>Ganancia neta es de: ${ activo ? gastos.gananciaNeta : 0 }</h4>
                    </div>
            
                    <button onClick={ejecutar}>Neta</button>
                </article>
        </div>
    )
}

export default Calculadora;