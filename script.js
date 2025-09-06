const API_KEY = "ebHLJdieEATIgRWskHTZwG51aMRem0o1LsArkE77";
const BASE_URL = "https://api.nasa.gov/planetary/apod";

document.addEventListener("DOMContentLoaded", () => {
    getCurrentImageOfTheDay();
    loadSearchHistory();

    document.getElementById("search-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const date = document.getElementById("search-input").value;
        if (date) {
            getImageOfTheDay(date);
        }
    });
});

async function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split("T")[0];
    await fetchImage(currentDate, "NASA Image of the Day");
}

async function getImageOfTheDay(date) {
    await fetchImage(date, `Image on ${date}`);
    saveSearch(date);
    addSearchToHistory();
}

async function fetchImage(date, titleText) {
    try {
        const response = await fetch(`${BASE_URL}?api_key=${API_KEY}&date=${date}`);
        if (!response.ok) throw new Error("Failed to fetch image");
        const data = await response.json();

        const container = document.getElementById("current-image-container");
        container.innerHTML = `
            <h2>${titleText}</h2>
            <h3>${data.title}</h3>
            <img src="${data.url}" alt="${data.title}">
            <p>${data.explanation}</p>
        `;
    } catch (error) {
        console.error(error);
        alert("Error fetching data. Please try again later.");
    }
}

function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    if (!searches.includes(date)) {
        searches.push(date);
        localStorage.setItem("searches", JSON.stringify(searches));
    }
}

function addSearchToHistory() {
    const searchHistory = document.getElementById("search-history");
    searchHistory.innerHTML = "";

    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    searches.forEach((date) => {
        const li = document.createElement("li");
        li.textContent = date;
        li.addEventListener("click", () => getImageOfTheDay(date));
        searchHistory.appendChild(li);
    });
}

function loadSearchHistory() {
    addSearchToHistory();
}
