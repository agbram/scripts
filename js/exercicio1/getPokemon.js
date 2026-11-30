import axios from "axios";
import "dotenv/config";
import {mkdir,writeFile} from "node:fs/promises";

async function execute() {
  try {
    const api = axios.create({ baseURL: process.env.BASEURL });
    // console.log(api.defaults.baseURL);
    const firstReqLimit = 1;
    // const { data: getAllPokesCount } = await api.get(`/pokemon/`, {
    //   params: { limit: firstReqLimit },
    // });
    // console.log(getAllPokesCount.count);
    // const { data: getAllPokes } = await api.get(`/pokemon/`, {
    //   params: { limit: getAllPokesCount.count },
    // });
    // const nomesPokemons = getAllPokes.results.map((pokemon) => pokemon.name);
    // console.log(getAllPokes.results.length)
    // nomesPokemons.forEach((name, indice) =>
    //   console.log(`Indice: ${indice}\nNome: ${name}\n----------`),
    // );
    const { data: getAllTypesCount } = await api.get(`/type/`, {
      params: { limit: firstReqLimit },
    });
    // console.log(getAllTypesCount);
    const { data: getAllTypes } = await api.get(`/type/`, {
      params: { limit: getAllTypesCount.count },
    });
    // console.log(getAllTypes)
    const nomesTipos = getAllTypes.results.map((tipo) => tipo.name);
    // console.log(nomesTipos)
    // nomesTipos.forEach((name) => console.log(`Nome to tipo: ${name}`));
    const allPokesWithType = {};

    for (const nomeTipo of nomesTipos) {
      const { data: pokesWithType } = await api.get(`/type/${nomeTipo}`);
      //   console.log(pokesWithType.pokemon.length)
      if (pokesWithType.pokemon.length > 0) {
        const onlyPokes = pokesWithType.pokemon.map(
          (poke) => poke.pokemon.name,
        );
        allPokesWithType[nomeTipo] = onlyPokes;
      }
    }

    const contagem = Object.entries(allPokesWithType).map(([tipo, pokemons]) => {
      return { tipo: tipo, quantidade: pokemons.length, names: pokemons};
    });
    // console.log(contagem);

    contagem.sort((a, b) => b.quantidade - a.quantidade)

    await mkdir("./tipos", { recursive: true })
      for(const item of contagem) {
          await writeFile(`./tipos/${item.tipo}.json`, JSON.stringify(item, null, 2))
      };

    console.log("============================");
    console.log("Script concluído com sucesso");
    console.log("============================");
  } catch (e) {
    console.log(e.message);
  }
}

execute();
