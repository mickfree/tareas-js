import { MonitorCheckIcon } from "lucide-react";

const frutas = ["manzana", "pera", "uva", "mango", "sandía"];

// Muestra cuántas frutas hay.
const numtotal = frutas.length;
console.log("Hay " + numtotal + " frutas");

// Muestra la primera y la última fruta.
const newList = [frutas.at(0), frutas.at(-1)] 
console.log(newList)

// Verifica si existe "uva" usando un método de búsqueda.
const findFruit = frutas.find((f) => f == "uva")
console.log(findFruit)

// Agrega "kiwi" al final.
const newfrutas = frutas.concat("kiwi")
console.log(newfrutas)

// Elimina "pera" del array.
const removeFruit = frutas.filter((f) => f != "pera")
console.log(removeFruit)


// 2. Limpieza de nombres
// Tienes este array:

const nombres = ["  ANA", "luis  ", " MaRía ", "cArLos"];

const listClean = nombres.map((n) => {
    const nameclean = n.trim().toLowerCase()
    return nameclean.charAt(0).toUpperCase() + nameclean.slice(1) 
})
console.log(listClean)

// 3. Mensajes secretos
const mensajes = [
 "Necesito pizza urgente",
 "La clave está en el bosque",
 "Javascript es divertido",
 "Hoy toca estudiar arrays"
];

const lettersList = ["pizza", "bosque", "divertido", "arrays"]

const listStract = mensajes.flatMap((m) => {
    const letters = m.split(" ")
    return letters.filter((l) => lettersList.includes(l))
})

console.log(listStract)

// 4. Detector de palabras prohibidas

const comentarios = [
 "Qué buen producto",
 "Esto es spam total",
 "Me encantó la atención",
 "Oferta falsa, suena spam",
 "Muy recomendado"
];

const letterSpam = "spam"

const spamList = comentarios.filter((c) => {
  return c.includes(letterSpam);
});

console.log(spamList)


// 5. Reemplazo en títulos
const titulos = [
 "Curso de javascript basico",
 "aprende javascript desde cero",
 "javascript para principiantes"
];

const convertList = titulos.map((t) => t.replaceAll("javascript", "JavaScript"))

console.log(convertList)


// 6. Top 3 jugadores
const puntajes = [85, 120, 99, 140, 70, 110];

const tierTops = puntajes.copyWithin()
const tier = tierTops.sort((a, b ) => (b - a)).slice(0, 3) // que raro el ordenamiento
console.log(tier)

// 7. Mochila del aventurero
const mochila = ["linterna", "cuerda", "agua", "mapa"];

const [first, second, ...rest] = mochila
console.log(first)
console.log(second)
console.log(rest)


// 8. Lista de invitados VIP
const invitados = ["Lucía", "Pedro", "Marta", "Juan", "Elena"];
const vipList = ["Sofia", ...invitados].filter((i) => i != "Marta").slice(0, -1).sort()

console.log(vipList)

// 9. Frases en modo robot
const frases = [
 "hola humano",
 "sistema activado",
 "modo prueba",
 "bateria cargada"
];

const newFrases = frases.map((f) => f.toUpperCase()).join("|")
console.log(newFrases)


// 10. Catálogo de productos
const productos = ["Laptop", "Mouse", "Teclado", "Monitor", "Audífonos"];

const postMouse = productos.indexOf("Mouse")
console.log(`La posición del mouse es: ${postMouse}`);

const listProducts = productos.map((p) => p.replace("Teclado", "Teclado mecánico")).filter((p) => p != "Audífonos")
console.log(listProducts)


// 11. Corrección de correos
const correos = [
 "  ANA@GMAIL.COM ",
 "luis@hotmail.com  ",
 " MARIA@OUTLOOK.COM"
];

const posicionesGmail = correos.map((correo, index) => {
    const cleanCorreo = correo.trim().toLowerCase();
    return cleanCorreo.endsWith("@gmail.com") ? index : -1; // no entendi
}).filter(pos => pos !== -1);

console.log(posicionesGmail);


// 12. Ranking de películas
const peliculas = ["Avatar", "Titanic", "Interestelar", "Amélie", "Gladiador", "Someboy"];

const ascMovies = peliculas.sort()
console.log(ascMovies)
const descMovies = peliculas.reverse()
console.log(descMovies)

const aMovies = peliculas.filter((p) => p.includes("a"))
console.log(aMovies)



// 13. Menú del restaurante
const menu = ["Pizza", "Hamburguesa", "Ensalada"];
const pasta = "Pasta"
const soup = "Sopa"

const newMenu = [pasta, ...menu, soup].slice(1)
console.log(`Hoy tenemos: ${newMenu.slice(0,-1).join(", ")} y ${newMenu[newMenu.length -1]}`)


// 14. Analizador de nombres de series
const series = ["Dark", "Breaking Bad", "Stranger Things", "You", "Lost"];
const lengthSeries = series.map((s) => s.length)
console.log(lengthSeries)

const lowerSeries = series.map((s) => s.toLowerCase())
console.log(lowerSeries)

const filterSeries = series.filter((s) => s.length > 4);
console.log(filterSeries)


// 15. La caja misteriosa
const caja = ["gema", "moneda", "llave", "poción", "mapa"];
const [firstc, secondc, ...restc] = caja
console.log(firstc)
console.log(secondc)

const verify = restc.indexOf("llave")
if (verify !== -1){
    console.log("existe la llave en la lista")
}
else{
    console.log("no existe la llave en la lista")
}

const orderRestc = restc.sort()
console.log(orderRestc)

// 16. Organizador de nombres mágicos
const personajes = ["  harry", "HERMIONE ", " ron ", "draco", " luna lovegood "];

const cleanCharacters = personajes
    .map((p) => p.trim().toLowerCase())
    .filter((p) => p.includes("o"))
    .map((p) => p.replace("draco", "Draco Malfoy"))
    .sort()
console.log(cleanCharacters)