import './App.css'
import NavBar from "./components/NavBar"
import ItemListContainer from "./components/ItemListContainer"

function App() {
  return (
    <>
      <NavBar />
      <ItemListContainer greeting="¡Bienvenido a Softech! Tu tienda de notebooks al mejor precio 💻" />
    </>
  )
}

export default App

