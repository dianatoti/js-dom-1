// Consegna

// Inseriamo in pagina l’immagine della lampadina spenta che trovate in allegato e accanto un bottone con la scritta “Accendi”.

// Al click del bottone, la lampadina dovrà accendersi (dovremo quindi utilizzare l’immagine della lampadina accesa, sempre in allegato)

// BONUS

// Facciamo accendi e spegni:

// Al primo click la lampadina si accende e nel bottone compare la scritta "Spegni"
// Al secondo click la lampadina si spegne e nel bottone compare la scritta "Accendi"
// E così via...
const lampElem = document.getElementById("lamp");
const buttonElem = document.getElementById("toggle");
const fraseElem = document.getElementById("frase");

let isOn = false
console.log(isOn);

buttonElem.addEventListener("click", function() {

console.log(buttonElem);


    if (isOn) {
    lampElem.src = "img/yellow_lamp.png";
    fraseElem.textContent = "Sei una luce!";
    buttonElem.textContent = "Spegni";
    isOn = false;
 } else {
    lampElem.src = "img/white_lamp.png";
    fraseElem.textContent = "Credi in te!";
    buttonElem.textContent = "Accendi";
    isOn = true;
 }
console.log(lampElem.src);
console.log(fraseElem.textContent);

 });