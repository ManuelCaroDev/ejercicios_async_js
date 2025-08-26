/* 
Ejercicio 2

Ahora realizaremos una petición a la PokeAPI, queremos mostrar al entrar en la página la imagen de un Pokemon, la magia estará en que cada vez que recargues la página, será un nuevo Pokemon dentro de la primera generación de Pokemon, es decir, del 1 al 151.

Los Pokemon no solo tienen una imagen, si no que tendrán muchas, hay que hallar la manera de encontrar la que más os guste.

HTML y URL

Para ello el HTML será muy sencillo, y la URL esta vez os la aportaremos directamente, aunque os aconsejamos echarle un ojo a la documentación ya que es muy completa.

Documentación: https://pokeapi.co/

URL: https://pokeapi.co/api/v2/pokemon/1

Tened en cuenta que esta URL se refiere al pokemon número 1, que es bulbasaur, debemos hallar la manera de con una url similar ir consiguiendo pokemons aleatorios dentro de unos límites

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="index.js" defer></script>
</head>
<body>
    <img class="random-image">
</body>
</html>


*/

//despues de buscar informacion en la api, sabemos que cada pokemon corresponede a la direccion "https://pokeapi.co/api/v2/pokemon/" mas un numero. 

//creamos una variable que nos calcule un numero aleatorio entre 1 y 151 para despues agregarle el numero a la direccion en el fetch
const randomPokemon = Math.floor(Math.random() * 152) + 1;

fetch("https://pokeapi.co/api/v2/pokemon/" + randomPokemon)
  .then((res) => res.json())
  .then((res) => {
    const pokemon = res;
    console.log(pokemon);

    const h1 = document.createElement("h1");
    h1.innerText = pokemon.name;
    document.body.prepend(h1);

    const img = document.querySelector("img");
    img.src = pokemon.sprites.front_default;
    img.alt= pokemon.name


  })
  .catch((error) => console.error("No encontrado:", error));
