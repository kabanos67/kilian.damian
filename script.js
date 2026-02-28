
const games = [
    ["Minecraft", "Gra survivalowa w otwartym świecie."],
    ["EA Sports FC", "Najpopularniejsza na świecie symulacyjna gra sportowa skupiająca się na piłce nożnej."],
    ["Rocket League", "Dynamiczna gra sportowa łącząca zasady piłki nożnej z samochodami o napędzie rakietowym."],
    ["Among Us", "Gra multiplayer o oszustach."],
    ["Fortnite", "Gra battle royale i budowanie."],
    ["Fall Guys", "Chaotyczna gra typu battle royale."],
    ["Counter-Strike: Global Offensive", "Taktyczna strzelanka pierwszoosobowa."]
];


const quotes = [
    "Fun fact: Creeper powstał przez przypadek!",
    "Gry tworzą nowe znajomości.",
    "Gry to świetny sposób na rozwój kreatywności.",
    "Pamiętaj, że każda gra uczy czegoś nowego."
];


const gamesList = document.getElementById("games-list");

function displayGames(filter = "") {
    gamesList.innerHTML = "";
    const filteredGames = games.filter(game => game[0].toLowerCase().includes(filter.toLowerCase()));
    filteredGames.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card";
        card.innerHTML = `<h3>${game[0]}</h3><p>${game[1]}</p>`;
        gamesList.appendChild(card);
    });
}


const searchBox = document.getElementById("search-box");
searchBox.addEventListener("input", () => {
    displayGames(searchBox.value);
});


const login = document.getElementById("login");
const usernameInput = document.getElementById("username");
const welcome = document.getElementById("welcome");

login.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    if(username) {
        welcome.textContent = `Witaj ${username}!`;
    } else {
        alert("Proszę podać swoje imię!");
    }
});


const randomQuote = document.getElementById("random-quote");
function showRandomQuote() {
    const index = Math.floor(Math.random() * quotes.length);
    randomQuote.textContent = quotes[index];
}


const body = document.body;
const motyw = document.getElementById("motyw");

function randomColor() {
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    body.style.backgroundColor = `rgb(${r},${g},${b})`;
}

motyw.addEventListener("click", () => {
    body.classList.toggle("dark-theme");
});


displayGames();
showRandomQuote();
randomColor();