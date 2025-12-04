// ! A : Fase di preparazione
//  il prezzo del biglietto è definito in base ai km (0.21 € al km) 
const pricePerKm = 0.21;
// - va applicato uno sconto del 20% per i minorenni (1.0 - 0.2 = 0.8)
const youngDiscount = 0.8;
// - va applicato uno sconto del 40% per gli over 65. (1.0 - 0.4 = 0.6)
const elderDiscount = 0.6;


// # B : Raccolta delle informazioni e dei dati
const distance = parseInt(prompt("Inserisci i km che vuoi percorrere"));
const age = parseInt(prompt("Inserisci la tua eta'"));

let result;


// SE ANCHE UNO SOLO DEI DUE E' NAN
// if (isNaN(age) || isNaN(distance)){
//     console.warn("hai inserito i numeri in maniera errata");
// }


// # C : Elaborazione
// Se entrambi i numeri inseriti sono validi
if (isNaN(age) === false && isNaN(distance) === false ){
    console.log(`L'utente attuale vuole percorrere ${distance} km e dice di avere ${age} anni`);
    if ( age < 18){
        result = (pricePerKm * distance) * youngDiscount; 
    } else if (age >= 65){
        result = (pricePerKm * distance) * elderDiscount; 
    } else {
        result = pricePerKm * distance;
    }

    // D: Output
    console.log(`Il risultato e' ${result.toFixed(2)}$`);
} else {
    console.warn("I valori inseriti non sono numerici, ricarica la pagina e riprova")
}