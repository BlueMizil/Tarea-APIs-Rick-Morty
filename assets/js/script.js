var personajes = null;

var url = "https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10";

function cargarPersonajes() {
  if (personajes != null) {
    document.getElementById("mensaje").innerHTML = "Estos datos ya estaban guardados, no se llamo a la API de nuevo.";
    mostrarLista(personajes);
    return;
  }

  document.getElementById("mensaje").innerHTML = "Llamando a la API...";

  fetch(url)
    .then(function (respuesta) {
      return respuesta.json();
    })
    .then(function (datos) {
      personajes = datos;
      document.getElementById("mensaje").innerHTML = "Datos obtenidos de la API.";
      mostrarLista(personajes);
    });
}

function mostrarLista(lista) {
  var html = "<h2>Lista de personajes</h2>";

  for (var i = 0; i < lista.length; i++) {
    var p = lista[i];
    html += "<div class='tarjeta'>";
    html += "<img src='" + p.image + "'>";
    html += "<p>ID: " + p.id + "</p>";
    html += "<p>" + p.name + "</p>";
    html += "<p>Especie: " + p.species + "</p>";
    html += "</div>";
  }

  document.getElementById("resultados").innerHTML = html;
}

//BOTON 2
function agruparPorEspecie() {
  if (personajes == null) {
    fetch(url)
      .then(function (respuesta) {
        return respuesta.json();
      })
      .then(function (datos) {
        personajes = datos;
        dibujarGrupos(personajes);
      });
  } else {
    document.getElementById("mensaje").innerHTML = "Usando los datos que ya estaban guardados.";
    dibujarGrupos(personajes);
  }
}

function dibujarGrupos(lista) {
  var grupos = {};
  for (var i = 0; i < lista.length; i++) {
    var p = lista[i];
    var especie = p.species;

    if (!grupos[especie]) {
      grupos[especie] = [];
    }

    grupos[especie].push(p);
  }

  var nombresEspecies = Object.keys(grupos);
  nombresEspecies.sort();

  var html = "";

  for (var j = 0; j < nombresEspecies.length; j++) {
    var nombreEspecie = nombresEspecies[j];
    html += "<h2>" + nombreEspecie + "</h2>";

    var personajesDeEsaEspecie = grupos[nombreEspecie];
    for (var k = 0; k < personajesDeEsaEspecie.length; k++) {
      var p2 = personajesDeEsaEspecie[k];
      html += "<div class='tarjeta'>";
      html += "<img src='" + p2.image + "'>";
      html += "<p>" + p2.name + "</p>";
      html += "</div>";
    }
  }

  document.getElementById("resultados").innerHTML = html;
}

//BOTON 3
function verFicha() {
  if (personajes == null) {
    fetch(url)
      .then(function (respuesta) {
        return respuesta.json();
      })
      .then(function (datos) {
        personajes = datos;
        var indiceRandom = Math.floor(Math.random() * personajes.length);
        dibujarFicha(personajes[indiceRandom]);
      });
  } else {
    var indiceRandom = Math.floor(Math.random() * personajes.length);
    dibujarFicha(personajes[indiceRandom]);
  }
}

function dibujarFicha(p) {
  var html = "<h2>Ficha del personaje</h2>";
  html += "<div class='tarjeta'>";
  html += "<img src='" + p.image + "'>";
  html += "<p>ID: " + p.id + "</p>";
  html += "<p>Nombre: " + p.name + "</p>";
  html += "<p>Especie: " + p.species + "</p>";
  html += "</div>";

  document.getElementById("resultados").innerHTML = html;
}