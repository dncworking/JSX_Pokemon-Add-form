import { useEffect, useState } from "react";

function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [newName, setNewName] = useState("");
  const [newHp, setNewHp] = useState("");
  const [newFrontImg, setNewFrontImg] = useState("");
  const [newBackImg, setNewBackImg] = useState("");

  //Paema pokemonus is serverio
  const getData = async () => {
    try {
      const response = await fetch("http://localhost:3000/pokemon");
      if (!response.ok) throw new Error(`Error! Status: ${response.status}`);
      const results = await response.json();
      setPokemons(results);
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    getData();
  }, []);
//Prideda naujos pokemonius i serveri
  const handleSubmit = async () => {
    if (!newName || !newHp || !newFrontImg) {
      setError("Name, HP anf Front Image are required");
      return;
    }
    setError("");
    const newPokemon = {
      name: newName,
      hp: newHp,
      img: newFrontImg,
      backImg: newBackImg,
    };

    try {
      const resposne = await fetch("http://localhost:3000/pokemon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPokemon),
      });
      if (resposne.ok) {
        getData();
        setNewName("");
        setNewHp("");
        setNewFrontImg("");
        setNewBackImg("");
      }
    } catch (error) {
      setError("Nepavyko prideti pokemono");
    }
  };
//Rodo tik tuos pokemonius kurie atitinka search text
  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h1 style={{ textAlign: "center" }}>Pokemon Searcher</h1>
      <div
        style={{
          display: "flex",
          gap: "30px",
          justifyContent: "center",
          margin: "50px",
        }}
      >
        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            textAlign: "center",
          }}
        >
          Name
          <input
            type="text"
            placeholder="Name"
            value={newName}
            style={{ padding: "10px" }}
            onChange={(e) => setNewName(e.target.value)}
          />
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            textAlign: "center",
          }}
        >
          hp
          <input
            type="number"
            placeholder="hp"
            style={{ padding: "10px" }}
            value={newHp}
            onChange={(e) => setNewHp(e.target.value)}
          />
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            textAlign: "center",
          }}
        >
          Front Image URL
          <input
            type="text"
            placeholder="url"
            value={newFrontImg}
            style={{ padding: "10px" }}
            onChange={(e) => setNewFrontImg(e.target.value)}
          />
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            textAlign: "center",
          }}
        >
          Back Image URL
          <input
            type="text"
            placeholder="url"
            value={newBackImg}
            style={{ padding: "10px" }}
            onChange={(e) => setNewBackImg(e.target.value)}
          />
        </label>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: " center",
          marginBottom: "30px",
        }}
      >
        <button onClick={handleSubmit} style={{ padding: "10px" }}>
          Submit
        </button>{" "}
      </div>{" "}
      <div style={{ textAlign: "center", marginBottom: "20px", color: "red" }}>
        {error}
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <input
          type="text"
          placeholder="Search pokemon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            marginBottom: "20px",
            width: "200px",
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginInline: "200px",
        }}
      >
    {/* Atvaizduoja visus pokemonius su galimibe juos searchinti */}
        {filteredPokemons.map((pokemon) => (
          <div
            key={pokemon.id}
            style={{
              border: "2px solid gray",
              borderRadius: "10px",
              width: "180px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              margin: "20px",
            }}
          >
            <img
              src={pokemon.img}
              alt={pokemon.name}
              style={{ paddingTop: "10px" }}
            />
            <p style={{ textAlign: "center" }}>{pokemon.name}</p>
            <p style={{ marginTop: "0" }}>❤️ {pokemon.hp} hp</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default PokemonList;
