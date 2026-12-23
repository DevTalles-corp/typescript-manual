import { print } from '../helpers/print';
import * as z from 'zod';

const PokemonSchema = z.object({
  id: z.number(),
  name: z.string(),
  height: z.number(),
  weight: z.number(),
  types: z.array(
    z.object({
      type: z.object({ name: z.string() }),
    })
  ),
});

type Pokemon = z.infer<typeof PokemonSchema>;

const getPokemon = async (id: string | number): Promise<Pokemon> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data: unknown = await response.json();

  return PokemonSchema.parse(data);
};

print('Cargando pokemon');
const charmander = await getPokemon(4);
print(
  `Valido: #${charmander.id} ${charmander.name} ${JSON.stringify(
    charmander.types
  )}`
);

const result = PokemonSchema.safeParse({ id: '25', name: 'Pikachu' });

if (!result.success) {
  print('Datos no son validos');
  print(z.prettifyError(result.error));
}
