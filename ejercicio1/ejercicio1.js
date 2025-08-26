/* Accederemos a los datos de una API pública de Game Of Thrones, queremos un select con todos 
los nombres de los personajes para que cuando un usuario seleccione un nombre salga su imagen 
en el medio de la página

HTML
Os aportamos el HTML sobre el que haremos el ejercicio

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="index.js" defer></script>
</head>
<body>
    <select id="character-list"></select>
    <div>
        <img class="character-image">
    </div>
</body>
</html>



Para obtener los datos con los que jugar necesitaremos estudiar la documentación de la API y buscar la url necesaria para los datos que queramos, para este paso os pedimos que de verdad os esforcéis buscándola en la documentación, queremos la url que me traiga los datos de todos los personajes de GOT, sin embargo, en la slide siguiente tendréis la url directa de esos datos.

URL de la documentación (para que indaguéis): https://thronesapi.com/

Esta sería la URL final (la que deberéis utilizar para vuestra petición):
https://thronesapi.com/api/v2/Characters

*/

fetch("https://thronesapi.com/api/v2/Characters")
  .then((res) => res.json())
  .then((res) => {
    const Characters = res;
    const select = document.getElementById("character-list");
    const firstOption = document.createElement("option");
    firstOption.innerText = "Elige un personaje";
    select.appendChild(firstOption);

    for (const character of Characters) {
      const option = document.createElement("option");
      option.value = character.fullName;
      option.innerText = character.fullName;
      select.appendChild(option);
    }

    //En esta parte del codigo no me cogia las imagenes y no sabia por que, y he buscado informacion y como tiene puesta una clase en vez de un id, img hay que tratarlo como un array y tenia que ponerle el [0] para que pintase la imagen. Creo que es mas apropiado ponerle un id ya que solo vamos a pintar una sola imagen.
    const img = document.getElementById("character-image");

    select.addEventListener("change", () => {
      const findImgUrl = Characters.find(
        (character) => character.fullName === select.value
      );

      //En esta parte del codigo no me cogia las imagenes y no sabia por que, y he buscado informacion y como tiene puesta una clase en vez de un id, img hay que tratarlo como un array y tenia que ponerle el [0] para que pintase la imagen. Creo que es mas apropiado ponerle un id ya que solo vamos a pintar una sola imagen.
      img.src = findImgUrl.imageUrl;
      img.alt = findImgUrl.fullName;
    });
  });
