//RA3Ex7 - Activitats ràpides DOM JS
console.log("holaa");

//1 - Selecció: Usa querySelector per canviar el color d'un <h1> quan la pàgina carregui.
let h1 = document.querySelector("h1");
h1.style.color = "blue";

//2 - Contingut: Fes que un paràgraf <p> mostri "Hola Món" usant textContent.
let p = document.querySelector("p");
p.textContent = "Hola Món";

//3 - Atributs: Canvia la 'src' d'Atuna imatge <img> usant settribute.

let img = document.querySelector("#imatge-canviant");
img.setAttribute("src", "https://i1.sndcdn.com/artworks-wP9vjKVD3lWWpXiN-AVq8Lg-t500x500.jpg");


//4 - Estils: Canvia el color de fons (backgroundColor) d'un element en fer-li clic.

let botobackground = document.querySelector("#boto-alerta");
let caixa = document.querySelector("#caixa-estil");

botobackground.addEventListener("click", function(){
    caixa.style.backgroundColor = "Red";
});


//5 - Classes: Crea un botó que afegeixi/tregui la classe 'actiu' amb classList.toggle.

let botoToggle = document.querySelector("#boto-toggle");
let textactiu = document.querySelector("#text-classe");

botoToggle.addEventListener("click", function(){
    textactiu.classList.toggle("actiu");
});

//6 - Esdeveniments: Afegeix un addEventListener a un botó perquè tregui una alerta (alert).

botobackground.addEventListener("click", function(){
    alert("Hola! Has clicat el botó!");
});

//7 - Estructura: Crea un nou <li> amb createElement i afegeix-lo a una <ul> amb appendChild.

let AfegirNouElement = document.querySelector("#boto-afegir");
let llista = document.querySelector("#llista-compra");

AfegirNouElement.addEventListener("click", function(){
    let Cocacola = document.createElement("li");
    Cocacola.textContent = "Cocacola";
    llista.appendChild(Cocacola);
});

//8 - Eliminació: Fes que un element desaparegui en fer-li clic usant el mètode remove().

let Eliminar = document.querySelector("#element-eliminar");

Eliminar.addEventListener("click", function(){
    Eliminar.remove();
});