//importar las imagenes
import {pikachu, raichu, charmander, charizard} from '../assets'
import type { Pokemon } from '../types';

const POKEMON_MOCK: Pokemon[] = [
  {
    id: 1,
    nombreBase: "Pikachu",
    nombreEvo: "Raichu",
    imgBase: pikachu,
    imgEvo: raichu,
    estado: false,
  },
  {
    id: 2,
    nombreBase: "Charmander",
    nombreEvo: "Charizard",
    imgBase: charmander,
    imgEvo: charizard,
    estado: false,
  }
]

export default POKEMON_MOCK;