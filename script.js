// Descrizione:
// Visualizzare in pagina 5 numeri casuali.Da lì parte un timer di 30 secondi.
//     Dopo 30 secondi i numeri scompaiono e appaiono invece 5 input in cui l'utente deve inserire i numeri che ha visto precedentemente, nell'ordine che preferisce.

// Dopo che sono stati inseriti i 5 numeri, il software dice quanti e quali dei numeri da indovinare sono stati individuati.

//     NOTA: non è importante l'ordine con cui l'utente inserisce i numeri, basta che ne indovini il più possibile.

// Milestone 0
// Creare l'interfaccia ( anche senza css),

// Milestone 1
// Generare i 5 numeri random,
//     Stampare i 5 numeri in pagina,
//         Far scomparire i 5 numeri dopo 30 secondi e mostrare gli input,

//             Milestone 2
// Al click sul bottone leggere i numeri inseriti dall'utente,
// Controllare quanti dei umeri sono stati indovinati,
//     Stampare il risultato del punteggio


//iniziamo con il dare il benvenuto al giocatore, dopo 3 secondi dal saluto mostriamo  
//  5 numeri random, e non appena compariranno questi 5 numeri random avvieremo un timer di 30 secondi
//alla fine dei 30 secondi, allora compariranno 5 input al nostro utente, in cui dovra iserire i 5 numeri random che ricorda di aver visto
//procediamo poi a creare un bottone dove l'utente si appoggerà alla fine, dopo aver sceto i 5 numeri, e con l'effetto click l'utente terminera il gioco e procederemo con il dare il risultato e in caso i numeri indovinati

const benvenuto = document.querySelector("h1")
const istruzioniElem = document.getElementById("istruzioni")
const navElem = document.getElementById("nav")
const btnElem = document.getElementById("submit")
const a = document.getElementById("numero")
const b = document.getElementById("numero2")
const c = document.getElementById("numero3")
const d = document.getElementById("numero4")
const e = document.getElementById("numero5")
const risultato = document.getElementById("risultato")
const verificaBtn = document.getElementById("verifica")
const resetBtn = document.getElementById("reset")


benvenuto.innerHTML = "Benvenuto <br> Ti presento il gioco dei numeri" 
setTimeout(function(){
    benvenuto.innerHTML = ""
}, 2000);


setTimeout(() => {
    istruzioniElem.classList.remove("d-none")
    istruzioniElem.innerHTML = "Segui queste istruzioni"
}, 3000); // 3000 millisecondi = 3 secondi



setTimeout(() =>  {
    navElem.classList.remove("d-none")
}, 3000)

setTimeout(() =>{
    btnElem.classList.remove("d-none")
}, 3000)



const numeriCasuali = [];

btnElem.addEventListener("click", function(event){
event.preventDefault
navElem.remove()
istruzioniElem.remove()
btnElem.remove()

  

  for ( let i = 0; i < 5; i++){
    const numero = Math.floor(Math.random() *100) +1;
    numeriCasuali.push(numero)
  }

  const numeriMostrati = document.createElement("div")
    numeriMostrati.id = "numeriMostrati"
    numeriMostrati.classList.add("text-center", "py-4", "fs-3")
    numeriMostrati.innerHTML = `<h2>Ecco i tuoi 5 numeri casuali:</h2>
     <p>${ numeriCasuali.join(" - ")}</p>
  `;

   document.body.appendChild(numeriMostrati)

    const timerElem = document.createElement("h3") 
    timerElem.id = "timer"
    timerElem.classList.add("text-center", "py-4", )
    document.body.appendChild(timerElem)


    let count = 3;
    const intervalId = setInterval(function () {
        if (count === 0) {
            gestioneContenuto();
            clearInterval(intervalId)
        } else {
            timerElem.innerHTML = count; 
        }
        count--
    }, 1000);
})


function gestioneContenuto(){
    
    const numeri = document.getElementById("numeriMostrati")
   numeri.remove()
    

    const timer = document.getElementById("timer")
    timer.remove()

    const input = document.getElementById("contenitoreInput")
     input.classList.remove("d-none")

    
    const verifica = document.getElementById("verifica")
    verifica.classList.remove("d-none")

    const risultato = document.getElementById("risultato")
    risultato.classList.remove("d-none")

    const resetBtn = document.getElementById("reset")
    resetBtn.classList.remove("d-none")
    
    }


    function controlla(){
        alert("verifica in corso...")

       const risposte = [
        Number(a.value),
        Number(b.value),
        Number(c.value),
        Number(d.value),
        Number(e.value)
       ]

        let giuste = 0
        
        for (let i = 0; i<5; i++){
            if(risposte[i] === numeriCasuali[i]){
                giuste++
            }
        }
    
        if (giuste == 5){
            risultato.innerHTML = `<h1>Hai indovinato ${giuste} numeri su 5!</h1>
        <p>I numeri erano: <b>${numeriCasuali.join(" - ")}</b></p><br><h2>Complimenti hai Vinto 🎖️🎉</h2>
      `
        }else{
            risultato.innerHTML = `<h1>Hai indovinato ${giuste} numeri su 5!</h1>
        <p>I numeri erano: <b>${numeriCasuali.join(" - ")}</b></p><br><h2>Mi dispiace, hai Perso...Ritenta😊💪</h2>
      `
        }
      

    }





verificaBtn.addEventListener("click", function(){
   
    document.getElementById("numero").disabled = true;
    document.getElementById("numero2").disabled = true;
    document.getElementById("numero3").disabled = true;
    document.getElementById("numero4").disabled = true; 
    document.getElementById("numero5").disabled = true;

    this.disabled = true;

    controlla()

})



resetBtn.addEventListener("click", function(){
    location.reload();
})