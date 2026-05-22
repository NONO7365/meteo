let bouton = document.getElementById("btn-meteo")
let resultat = document.getElementById("resultat")

bouton.addEventListener("click", () => {
    fetch("https://wttr.in/Paris?format=j1")
        .then(response => response.json())
        .then(data => {
            let temperature = data.current_condition[0].temp_C
            resultat.textContent = "Il fait " + temperature + "°C à Paris"
        })
})