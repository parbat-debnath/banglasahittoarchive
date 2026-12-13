async function displayBookdByCategoty() {
    const response = await fetch("data/books.json");
    const books = await response.json();

    const catalog = document.getElementById("book-catalog");

    const categories = {};

    books.forEach(book => {
        if(!categories[book.category]) {
            categories[book.category] = [];
        }

        categories[book.category].push(book);
    });

    const sortedCategories = Object.keys(categories).sort();

    sortedCategories.forEach(category => {
        const section = document.createElement("section");
        const heading = document.createElement("h2");
        heading.textContent = category.toUpperCase();
        section.appendChild(heading);

        categories[category].sort((a,b) => {
            a.title.localeCompare(b.title, "bn");
        });

        const list = document.createElement("ul");
        list.classList.add("list");
        categories[category].forEach(book => {
            const listElement = document.createElement("li");
            const bookElement = document.createElement("a");
            bookElement.textContent = `${book.title} - ${book.author}`;
            bookElement.href = `pages/reader.html?id=${encodeURIComponent(book.id)}&chapter=1`;
            listElement.appendChild(bookElement);
            list.appendChild(listElement);
        });
        section.appendChild(list);
        catalog.appendChild(section);
    });
}

displayBookdByCategoty();