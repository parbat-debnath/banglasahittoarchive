const params = new URLSearchParams(window.location.search);

const bookId = params.get("id");
console.log(bookId);

let chapterNumber = Number(params.get("chapter")) || 1;
console.log(chapterNumber);

const titleElement = document.getElementById("bookTitle");
const authorElement = document.getElementById("bookAuthor");
const readerElement = document.getElementById("reader");
const chapterNav = document.getElementById("chapterNav");

const homeBtn = document.getElementById("homeBtn");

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
        const errorElement = document.createElement("div");
        errorElement.classList.add("errorElement");
        errorElement.textContent = "Chapter could not be loaded.";
        readerElement.innerHTML = "";
        readerElement.appendChild(errorElement);
        console.error(error);
    }
}

function navigateToChapter(number) {
    const url = new URL(window.location.href);
    url.searchParams.set("chapter", number);
    window.location.replace(url);
}

async function initiaizeReader() {
    try {
        homeBtn.addEventListener("click", () => {
            window.location.replace("../")
        });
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

        console.log(book.totalChapters);

        for(let i = 0; i < +book.totalChapters; i++)
        {
            const navBox = document.createElement("button");
            navBox.textContent = i + 1;
            navBox.classList.add("navBox")
            navBox.onclick = () => {
                navigateToChapter(i + 1);
            }
            if(i + 1 === chapterNumber)
            {
                navBox.classList.add("active")
            }
            chapterNav.appendChild(navBox);
        }
    } catch (error) {
        readerElement.textContent = "Something went wrong.";
        console.error(error);
    }

}
initiaizeReader();