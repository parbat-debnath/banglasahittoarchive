import { container, searchBar } from "./dom.js";

let books = [];

async function loadBooks() {
    const response = await fetch("data/books.json");
    books = await response.json();
}

function searchBooks(query) {
    query = query.trim().toLowerCase();

    if(!query) {
        return [];
    }

    return books.filter(book => {
        return (
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query) ||
            book.description.toLowerCase().includes(query) ||
            book.id.toLowerCase().includes(query) ||
            book.category.toLowerCase().includes(query)
        );
    });
}

function displayResults(results) {
    container.innerHTML = "";

    if(searchBar.value === "")
    {
        container.innerHTML = "";
        return;
    }

    if(results.length === 0)
    {
        container.textContent = "No results found.";
        return;
    }

    results.forEach(book => {
        const card = document.createElement("div");
        
        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = book.author;

        const href = `pages/reader.html?id=${encodeURIComponent(book.id)}&chapter=1`;

        card.append(title, author);
        card.classList.add("searchResultCard");

        card.addEventListener("click", () => {
            window.location.href = href;
        })

        container.appendChild(card);
    });
}

async function initializeSearch() {
    await loadBooks();

    searchBar.addEventListener("input", () => {
        const query = searchBar.value;
        const results = searchBooks(query);
        displayResults(results);
    });
}

initializeSearch();