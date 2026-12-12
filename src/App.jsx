import './App.css'
import Calculadora from './components/calculadora'
import {BrowserRouter, Link, Route, Routes} from "react-router"
import Roi from './components/calculadorROi'

function App() {
  return (
    <div className='main-container'>
      <BrowserRouter>
        <header className='cabecera'>
          <nav className='barra-navegacion'>
              <li className='padre-lista'>
                <Link to="roi">
                    <ul>Ir a ROI</ul>
                </Link>
                <Link to="/">
                  <ul>Balance Total</ul>
                </Link>
              </li>
          </nav>
        </header>
        <Routes>
          <Route path='/' element={<Calculadora />}/>
          <Route path='roi' element={<Roi />}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
