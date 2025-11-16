let juegos = ['Zelda','Mario','Metroid','Chrono'];
// console.log("Largo:",juegos.length);

juegos.forEach((elemento, indice, arr) => {
	console.log(elemento, indice, arr);
})

let nuevaLongitud = juegos.unshift('Fire Emblem');
console.log({nuevaLongitud, juegos});
