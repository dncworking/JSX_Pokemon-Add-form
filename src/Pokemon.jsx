function Pokemon({ pokemon, getData }) {
  //Paemam by id pokemona
  const updateData = async (id) => {
    try {
      //1. get pokemon by id
      const response = await fetch("http://localhost:3001/pokemon/" + id);
      if (!response.ok) {
        throw new Error("Get one pokemon ws not successfull");
      }
      const pokemon = await response.json();

      //2. update pokemons hp property PATCH
      const requestOptions = {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hp: pokemon.hp + 10 }),
      };

      const response2 = await fetch(
        "http://localhost:3001/pokemon/" + id,
        requestOptions,
      );
      if (!response2.ok) {
        throw new Error("Patch was not successfull");
      }
      getData();
    } catch (error) {
      alert(error.message);
    }
  };
  // Deletiniman pokemona
  const deleteData = async (id) => {
    try {
      const requestOptions = {
        method: "DELETE",
      };
      const response = await fetch(
        "http://localhost:3001/pokemon/" + id,
        requestOptions,
      );
      if (response.ok) {
        alert("data deleted");
        getData();
      } else {
        throw new Error("Error");
      }
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <>
      <div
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
        <button onClick={() => deleteData(pokemon.id)}>Delete</button>
        <button onClick={() => updateData(pokemon.id)}>
          +10 Health points
        </button>
      </div>
    </>
  );
}
export default Pokemon;
