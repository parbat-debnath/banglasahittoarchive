const params = new URLSearchParams(window.location.search);

const bookId = params.get("id");
console.log(bookId);

let chapterNumber = Number(params.get("chapter")) || 1;
console.log(chapterNumber);

const titleElement = document.getElementById("bookTitle");
const authorElement = document.getElementById("bookAuthor");
const readerElement = document.getElementById("reader");

const prevBtn = document.getElementById("previous");
const nextBtn = document.getElementById("next");

async function loadBook() {
    const response = await fetch("../data/books.json");

    if(!response.ok)
    {
        throw new Error("Couldn't load books.json");
    }

    const books = await response.json();

    const book = books.find(book => book.id === bookId);

    console.log(book);
    if(!book)
    {
        throw new Error("Book not found");
    }


    titleElement.textContent = book.title;
    
    authorElement.textContent = book.author;

    return book;
}

async function loadChapter(book) {
    const chapterFile = String(chapterNumber).padStart(2, "0");
    const path = `../content/books/${book.id}/chapter-${chapterFile}.md`;

    try {
        readerElement.textContent = "Loading chapter...";

        const response = await fetch(path);

        if(!response.ok) {
            throw new Error("Chapter not found");
        }

        const markdown = await response.text();
        const html = marked.parse(markdown);
        readerElement.innerHTML = DOMPurify.sanitize(html);
        console.log(html);
        
    } catch (error) {
        readerElement.textContent = "Chapter could not be loaded.";
        console.error(error);
    }
}

function navigateToChapter(number) {
    const url = new URL(window.location.href);
    url.searchParams.set("chapter", number);
    window.location.href = url;
}

async function initiaizeReader() {
    try {
        const book = await loadBook();

        await loadChapter(book);

        prevBtn.disabled = chapterNumber <= 1;

        nextBtn.disabled = chapterNumber >= book.totalChapters;

        prevBtn.onclick = () => {
            navigateToChapter(chapterNumber - 1);
        };

        nextBtn.onclick = () => {
            navigateToChapter(chapterNumber + 1);
        };
    } catch (error) {
        readerElement.textContent = "Something went wrong.";
        console.error(error);
    }

}
initiaizeReader();