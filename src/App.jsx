import Saludo from './componentes/Saludo'
import Listado from './componentes/Listado'

const App = () => {
  console.log("Componente Saludo")
  return (
  <>   
    <Saludo nombre="Gerardo" edad={21} />
    <Listado />
  </>
  )
}

export default App