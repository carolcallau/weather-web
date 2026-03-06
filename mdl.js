let id;

export async function updateWeather(cidade) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&lang=pt_br&appid=3c0509684eb4bea46cec104b0cbc6367`);
        
        if (!response.ok) {
            throw new Error(response.status)
        }

        let json = await response.json();
        updateDOM(json)

    } catch (error) {
        if (error.message == 404) {
            alert("Cidade não encontrada!")
        }
    }
}

export function askLocation () {
    if(!navigator.geolocation) {
        console.log("Geolocalização não suportada");
        return;
    } else {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            updateWeatherFromCoordinates(lat, lon);
        }, () => {
            console.log("Usuário negou autorização!");
        }
        );
    };
}

async function updateWeatherFromCoordinates(lat, lon) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=pt_br&appid=3c0509684eb4bea46cec104b0cbc6367`);
        
        if (!response.ok) {
            throw new Error(response.status)
        }

        let json = await response.json();
        updateDOM(json)

    } catch (error) {
        if (error.message == 404) {
            alert("Cidade não encontrada!")
        }
    }
}

function updateDOM(json) {
    console.log(id)
        let local = document.querySelector(".city");
        local.textContent = json.name;
        let temp = document.querySelector(".temp");
        temp.textContent = `${Math.round(json.main.temp)}º⁠`
        let condicao =  document.querySelector(".condition"); 
        condicao.textContent = json.weather[0].description
        let max = document.querySelector(".max");
        max.textContent = `Max:${Math.round(json.main.temp_max)}º`
        let min = document.querySelector(".min");
        min.textContent = `Min:${Math.round(json.main.temp_min)}º`

        updateTime(json.timezone);
        clearInterval(id);
        id = setInterval(updateTime, 1000, json.timezone);
        console.log(id)
        updateTheme(json)
}

function updateTheme(json) {
    const chuva = ["Thunderstorm", "Drizzle", "Rain"];
    const sol = ["Clear", "Clouds"];
    const container = document.querySelector('.container-weather');
    let img = document.querySelector('.imagem');

    if (chuva.includes(json.weather[0].main)) {
        container.style.backgroundColor = '#342565';
        img.innerHTML = `<img src="img/chuva.png" alt="">`
    } else if (sol.includes(json.weather[0].main)) {
        container.style.backgroundColor = '#229ed9';
        img.innerHTML = `<img src="img/sol.png" alt="">`
    } else if ("Snow" === json.weather[0].main) {
        container.style.backgroundColor = 'aliceblue';
        document.querySelector('input').classList.remove('input-tema');
        document.querySelector('input').classList.add('input-tema-dark', 'neve-input');
        document.querySelector('button').classList.add('neve-btn');
        document.querySelector('body').style.color = '#342565';
        img.innerHTML = `<img src="img/nevee.png" alt="">`
    } else if ("Atmosphere" === json.weather[0].main) {
       container.style.backgroundColor = 'gray'
    }
}

function updateTime(timezone) {
    // let nowInMilliseconds = Date.now()
    // let dateInMilliseconds = nowInMilliseconds + timezone * 1000
    // let agora = new Date(dateInMilliseconds)

    let agora = new Date(Date.now()+ timezone * 1000)
    const hora = agora.getHours().toString().padStart(2, '0');
    const minuto = agora.getMinutes().toString().padStart(2, '0');
    let horario = document.querySelector(".time");
    horario.textContent = `${hora}:${minuto}`
}