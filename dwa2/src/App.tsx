import './App.css'
import {Title,Card,Search} from "./components"
import { usePokemons } from './hooks'

function App() {
  const {pokemons,evolucionar,setFiltro} = usePokemons()
  return (
    <>
    <Search alEscribir={(valor)=>setFiltro(valor)}/>
    <Title texto="HOLA MUNDO!!!" />
    
    {
      pokemons.map((p)=>(
        <Card key={p.id}
          estado={p.estado}
          imagen={p.estado?p.imgEvo:p.imgBase}
          nombre={p.estado?p.nombreEvo:p.nombreBase}
          descripcion='descripcion'
          texto='Click me'
          accion={()=>evolucionar(p.id)}
        />
      ))
    }
    </>
  )
}
export default App
