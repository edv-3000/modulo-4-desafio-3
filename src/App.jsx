import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Navbar from './navbar'
import Home from './home'
import CardPizza from './CardPizza'
import './App.css'
import Footer from './footer'
import Loginpage from './loginpage'
import Registrerpage from './registrerpage'
import Cart from './cart'

function App() {
  
  const [mostrar,setMostrar] = useState("Home")
  const mostrarcambio = (Cambio)=>{
    setMostrar(Cambio)
  }

  const Cambio=()=>{
     
    if(mostrar === "Home"){
      return <Home/>
    }
    if(mostrar === "Loginpage"){
      return <Loginpage/>
    }
    if(mostrar === "Registrerpage"){
      return <Registrerpage/>
    }
    return null
  }
 
  return(
    <>
    <Navbar cambiarVista={mostrarcambio}/>
    {/*<Cambio/>*/}
    <Cart/>
    <Footer/>
    
    </>
  )
}

export default App
