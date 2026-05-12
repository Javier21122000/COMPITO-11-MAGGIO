/*
REGOLE
- Le risposte vanno scritte in JavaScript sotto ogni commento.
- Puoi testare aprendo index.html nel browser e guardando la console (DevTools).
- In alternativa: nel terminale, `node script.js`.
- Cerca nei motori di ricerca solo cose non viste a lezione. Tutto il necessario è già stato spiegato stamattina.
*/

/* ESERCIZIO 1 — Saluto personalizzato
   Crea due const "nome" e "cognome".
   Stampa con un template literal: "Ciao, mi chiamo Mario Rossi."
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const nome = 'Javier';
const cognome = 'Torres'

console.log(`Ciao , mi chiamo ${nome} ${cognome}`);


/* ESERCIZIO 2 — Calcolatrice base
   Due numeri "a" e "b".
   Stampa le 6 operazioni nel formato "10 + 3 = 13":
   somma, differenza, prodotto, divisione, resto (%), elevamento (**).
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const a = 10;
const b = 3;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a ** b);


/* ESERCIZIO 3 — Età nel tempo
   const annoNascita (scegli un anno).
   const annoCorrente = 2026.
   Stampa: età oggi, età tra 10 anni, età 5 anni fa.
   Formato: "Tra 10 anni avrai 35 anni."
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const annoNascita = '2000';
const annoCorrente = '2026';

console.log(`Oggi io ho ${annoCorrente - annoNascita} anni`)
console.log(`Tra 10 anni ne avrò ${annoCorrente - annoNascita + 10}`)
console.log(`5 anni fa ne avevo ${annoCorrente - annoNascita - 5}`)

/* ESERCIZIO 4 — Maggiorenne?
   Variabile "eta".
   Calcola "maggiorenne" come "eta >= 18".
   Stampa: "Età: 25 — Maggiorenne: true"
*/

/* SCRIVI QUI LA TUA RISPOSTA */
let eta = 25;
let maggiorenne = eta >= 18;

console.log(maggiorenne)



/* ESERCIZIO 5 — Tipo del valore
   Cinque variabili: una string, una number, una boolean, una null, una undefined.
   Stampa per ognuna: "nome è di tipo: string" usando typeof.
   In commento sopra la variabile null: spiega cosa ritorna typeof null e perché.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
console.log(typeof "ciao")
console.log(typeof 28)
console.log(typeof NaN)
console.log(typeof false)

/*typeoff null ritorna object per un vecchio bug di JavaScript */
console.log(typeof null)
console.log(typeof undefined)


/* ESERCIZIO 6 — === vs ==
   numero = 5
   stringa = "5"
   Stampa il risultato di "numero == stringa" e "numero === stringa".
   In commento, una riga: spiega la differenza.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
console.log(5 == "5")
console.log(5 === "5")
/* la seconda a differenza della prima, ritorna false perchè 
è un confronto stretto che considera non solo i 2 valori ma i 2 tipi messi a confronto*/



/* ESERCIZIO 7 — Conversioni implicite
   Senza eseguire il codice, prevedi in commento il risultato di queste 4 espressioni.
   Poi stampale per verificare.
   - "5" + 3
   - "5" - 3
   - true + 1
   - "10" * "2"
*/

/* SCRIVI QUI LA TUA RISPOSTA */
/* la prima è 53 perchè se ho almeno una stringa e il + il risultato concatena
La seconda è 2 perchè il - non concatena ma trasformain numeri
la terza è 2 perchè i true diventano 1 e false 0 in operazioni numeriche
la quarta è 20 perch tutte le operazioni tranne il + forzano il risultato in numeri*/
console.log("5" + 3)
console.log("5" - 3)
console.log(true + 1)
console.log("10" * "2")

/* ESERCIZIO 8 — Classificazione numero
   Variabile "n".
   Usando % e operatori logici, stampa tre righe:
   "n è pari: true/false"
   "n è divisibile per 3: true/false"
   "n è pari E divisibile per 3: true/false"
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const n = 30

const pari = n % 2 === 0;
const div3 = n % 3 === 0;
const paridiv3 = pari && div3;

console.log(`30 è pari: ${pari}`)
console.log(`30 è divisibile per 3: ${div3}`)
console.log(`30 è pari e divisibile per 3: ${paridiv3}`)


/* --EXTRA-- ESERCIZIO 9 — Triangolo
   Tre const "a", "b", "c" (lunghezze dei lati).
   Calcola perimetro.
   Determina il tipo: "equilatero", "isoscele", "scaleno".
   Stampa: "Triangolo isoscele, perimetro 15"
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const x = 5
const y = 5
const z = 5

const perimetro = x + y + z;

let tipotriangolo
if (x === y && y === z) {
   tipotriangolo = "equilatero";
} else if (x === y || x === z || y === z) {
   tipotriangolo = "isoscele";
} else {
   tipotriangolo = "scaleno";
}
console.log(`Triangolo ${tipotriangolo}, perimetro: ${perimetro}`)

