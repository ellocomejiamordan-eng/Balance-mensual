import './App.css'
import Calculadora from './components/calculadora'
import {BrowserRouter, Link, Route, Routes} from "react-router"
import Roi from './components/calculadorROi'
import UtilidadBruta from './components/UtilidadBruta'

function App() {
  return (
    <div className='main-container'>
      <BrowserRouter>
        <header className='cabecera'>
          <nav className='barra-navegacion'>
              <ul className='padre-lista'>
                <Link to="utilidadBruta">
                  <li>Utilidad Bruta</li>
                </Link>
                <Link to="roi">
                    <li>Ir a ROI</li>
                </Link>
                <Link to="/">
                  <li>Balance Total</li>
                </Link>
              </ul>
          </nav>
        </header>
        <Routes>
          <Route path='/' element={<Calculadora />}/>
          <Route path='roi' element={<Roi />}/>
          <Route path='utilidadBruta' element={<UtilidadBruta />}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
