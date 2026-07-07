const axios = require("axios");
const fs = require("fs").promises;
const path = require("path");

const main = async () => {
  let response = await axios.get("https://rickandmortyapi.com/api/character");
  let {
    data: { results },
  } = response;
  let characters = results
    .map((character) => {
      return {
        id: character.id,
        name: character.name,
        status: character.status,
        species: character.species,
      };
    })
    .map((person) => Object.values(person).join(", "))
    .join("\n");
  let lines = characters.split("\n");
  // lines = lines.slice(1);
  characters = lines.join("\n");

  await fs.writeFile(path.join(__dirname, "characters.csv"), characters);
  console.log(characters);
};

main();