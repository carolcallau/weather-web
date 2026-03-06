import * as mdl from "./mdl.js"

let cidade = document.querySelector('input');

// mdl.updateWeather(cidade.value);
    
window.addEventListener("load", () => {
    mdl.askLocation();
});

const btn = document.querySelector('button');

btn.addEventListener('click', () => {
    if(cidade.value === '') {
        alert('Preencha o campo')
    } else {
        mdl.updateWeather(cidade.value)
        cidade.value = cidade.value = ""
    }
});

