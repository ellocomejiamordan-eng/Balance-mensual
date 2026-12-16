import { useState } from "react";
import "../styles/calculadora.css"

const formatearMoneda = (cantidad) => {
    return new Intl.NumberFormat('es-DO', {
        style: 'currency',
        currency: 'DOP',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(cantidad || 0);
};

function Calculadora(){

    const [activo, setActivo] = useState(false)

    const [gastos, setGastos] = useState({
        renta: "",
        nominaEmpleados: "",
        serviciosBasicos: "",
        prestamos: "",
        impuestos: "",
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
    const totalGastos = Number(gastos.serviciosBasicos || 0) +
                        Number(gastos.otrosGastos || 0) +
                        Number(gastos.impuestos || 0) +
                        Number(gastos.nominaEmpleados || 0) +
                        Number(gastos.prestamos || 0) +
                        Number(gastos.mercanciaNueva || 0) +
                        Number(gastos.renta || 0);

                       
    const gananciaTotal =  Number(ingresos.ingresosExtras || 0) +
                           Number(ingresos.ingresosServicios || 0) +
                           Number(ingresos.ingresosVentas || 0) 
                            
    //margen neto
    //margen bruto
    //valor total
    const valorTotal = (gananciaTotal || 0) - (totalGastos || 0);
    const utilidadBruta = Number(ingresos.ingresosVentas  || 0) - Number(gastos.mercanciaNueva || 0)
    const ventas = Number(ingresos.ingresosVentas || 0)

    //validacion para los NaN
    const margenNeto = gananciaTotal > 0
        ? Number(((valorTotal / gananciaTotal) * 100).toFixed(2))
        : 0;


    const margenBruto = ventas > 0 
        ? Number(((utilidadBruta / ventas) * 100).toFixed(2))
        : 0; 

    //punto de equilibrio
    const costosFijos = Number(gastos.renta) + Number(gastos.nominaEmpleados) + Number(gastos.prestamos) + Number(gastos.serviciosBasicos) + Number(gastos.impuestos) + Number(gastos.otrosGastos)
    const costovariable = Number(gastos.mercanciaNueva) 
    const ventasTotal = Number(ingresos.ingresosVentas) 

    const margenContribucion = ventasTotal > 0 
        ? (ventasTotal - costovariable) / ventasTotal
        :  0;

    const puntoEquilibrio = Number((margenContribucion > 0
        ? costosFijos / margenContribucion 
        : 0).toFixed(2))

    const ejecutar = ()=> {
        setActivo(true)
    }

    const bloquearSignos = (e) => {
        const teclasBloqueadas = ["e", "E", "+", "-", "=", "/", "*", "%", "(", ")"];
        if (teclasBloqueadas.includes(e.key)) {
            e.preventDefault(); 
        }
    };

    //desarrollar el ROI

    return(
        <div className="espacio">
            <div className="contenedor">
                <article className="articulo">

                    <h3>Gastos</h3>

                    <input 
                    type="number"
                    placeholder="Renta"
                    name="renta"
                    value={gastos.renta}
                    onChange={manejoGastos}
                    onKeyDown={bloquearSignos}
                    />


                    <input 
                    type="number"
                    placeholder="Compra de mercancia"
                    name="mercanciaNueva"
                    value={gastos.mercanciaNueva}
                    onChange={manejoGastos}
                    onKeyDown={bloquearSignos}
                    />
                    
                    <input 
                    type="number"
                    placeholder="Nomina de empleados"
                    name="nominaEmpleados"
                    value={gastos.nominaEmpleados}
                    onChange={manejoGastos}
                    onKeyDown={bloquearSignos}
                    />

                    <input 
                    type="number"
                    placeholder="Luz, agua o internet"
                    name="serviciosBasicos"
                    value={gastos.serviciosBasicos}
                    onChange={manejoGastos}
                    onKeyDown={bloquearSignos}
                    />

                    <input 
                    type="number"
                    placeholder="Pago de prestamos"
                    name="prestamos"
                    value={gastos.prestamos}
                    onChange={manejoGastos}
                    onKeyDown={bloquearSignos}
                    />

                    <input 
                    type="number"
                    placeholder="Impuestos"
                    name="impuestos"
                    value={gastos.impuestos}
                    onChange={manejoGastos}
                    onKeyDown={bloquearSignos}
                    />

                    <input 
                    type="number"
                    placeholder="Otros gastos"
                    name="otrosGastos"
                    value={gastos.otrosGastos}
                    onChange={manejoGastos}
                    onKeyDown={bloquearSignos}
                    />
                </article>

                <article className="articulo-2">
                    <h3>Ingresos</h3>

                    <input 
                    type="number"
                    placeholder="Ventas del mes"
                    name="ingresosVentas"
                    value={ingresos.ingresosVentas}
                    onChange={manejoIngresos}
                    onKeyDown={bloquearSignos}
                    />
                
                    <input 
                    type="number"
                    placeholder="Ingresos por servicios"
                    name="ingresosServicios"
                    value={ingresos.ingresosServicios}
                    onChange={manejoIngresos}
                    onKeyDown={bloquearSignos}
                    />

                    <input 
                    type="number"
                    placeholder="Otros Ingresos"
                    name="ingresosExtras"
                    value={ingresos.ingresosExtras}
                    onChange={manejoIngresos}
                    onKeyDown={bloquearSignos}
                    />
                </article>
            </div>
                <article className="articulo-3">
                    <div>
                        <h3>Balance Total</h3>
                    </div>
                    <div className="informacion">
                        <h4>Las ganancias: ${activo ? formatearMoneda(gananciaTotal) : 0}</h4>
                        <h4>Ganancia neta: ${activo ? formatearMoneda(valorTotal) : 0}</h4>
                        <h4>Gastos total: ${activo ? formatearMoneda(totalGastos) : 0}</h4>
                        <h4>Margen neto: {activo ? margenNeto : 0}%</h4>
                        <h4>Margen bruto: {activo ? margenBruto : 0}%</h4>
                        <h4>Punto de equilibrio: {activo ? formatearMoneda(puntoEquilibrio) : 0}</h4>
                    </div>
                </article>
                <div className="manejo-boton">
                    <button className="boton-enviar" onClick={ejecutar}>Calcular</button>
                </div>
        </div>
    )
}

export default Calculadora;