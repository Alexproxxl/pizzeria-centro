import './App.css'
import './css/framework.css'
import { CartaMobil } from './componentes/CartaMobil'
import { Header } from './componentes/Header'
import { useEffect, useState } from 'react'
import { CartaDesktop } from './componentes/CartaDesktop'
import { CartaTablet } from './componentes/CartaTablet'

function App() {

  const [tablet, setTablet] = useState(false)
  const [desktop, setDesktop] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      setTablet(width > 1022)
      setDesktop(width > 1879)
    }
    window.addEventListener('resize', handleResize)
    handleResize()

    // limpiar el listener cuando el componente se desmonte
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
      <Header />

      {desktop ? <CartaDesktop/> : tablet ? <CartaTablet/> : <CartaMobil/>}

    <div className="footer-perso">
        <p> Menu / Carta</p>
    </div>
    
    </>
  )
}

export default App
