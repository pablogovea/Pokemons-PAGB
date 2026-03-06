import { useEffect, useState } from 'react'
import type { Pokemon } from "../types"

const usePokemons=()=>{
    //manejo de estado
    //estos <Pokemon[]> es como un cadenero en un bar... controla los types o tipos de datos
    //que vamos a tener... recuerden que Pokemon fueron los types que nosotros creamos
    const [filtro, setFiltro]=useState("")
    const [pokemons,setPokemon]=useState<Pokemon[]>([])
      const traerPokemons = async()=>{
        try{
          //mensajero que vaya por los datos, un rappi = fetch
          const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=200")
          //paquete abrirlo convertir a JSON
          const datos = await respuesta.json()
          // usar map para seleccionar solo datos que quiero
          //index es la posición de cada elemento en el json
          const listadoReal = datos.results.map((p:any, index:number)=>({
            id:index+1,
            nombreBase:p.name,
            nombreEvo:"pokemon shiny",
            imgBase: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index+1}.png`,
            imgEvo: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${index+1}.png`,
            estado:false
          }))
        setPokemon(listadoReal)
      }
      catch(error){
        console.error("Error al traer los datos", error)
      }
    }
    //use effect es un hook que actúa como un disparador o trigger
    //lo que hace es activar la función traerPokemon
    useEffect(()=>{
      traerPokemons()
    },[]) //este corchete que pusimos es para que no se ejecute infinitamente, solo una vez
    
    //función de evolucionar
    const evolucionar=(id:number)=>{
    setPokemon(prev =>prev.map(p=>p.id==id?{...p,estado:!p.estado}:p))
  }
  const PokemonFiltrado = pokemons.filter((p)=>{
    return p.nombreBase.toLocaleLowerCase().includes(filtro.toLocaleLowerCase());
  })
  return{
    pokemons:PokemonFiltrado,
    evolucionar,
    setFiltro
  }
}
export default usePokemons