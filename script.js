const myLibrary = [];

function Book(title, author, pages, haveRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.haveRead = haveRead;
    this.id = crypto.randomUUID();
    
}

function addBookToLibrary(title, author, pages, haveRead) {

    const book = new Book(title, author, pages, haveRead);
    myLibrary.push(book);
}


function displayBooks() {
    const bookContainer = document.getElementById("book-container"); 
    
    for (let i = 0; i < myLibrary.length; i++) {

        const currentBook = myLibrary[i];
        const bookCard = document.createElement("div");
        bookCard.id = "book-card"

        const titleP = document.createElement("p");
        titleP.textContent = currentBook.title;
        const authorP = document.createElement("p");
        authorP.textContent = currentBook.author;
        const pagesP = document.createElement("p");
        pagesP.textContent = currentBook.pages + " pages";
        const haveReadP = document.createElement("p");
        if (currentBook.haveRead) {
            haveReadP.textContent = "✔️ Read";
        } else {
            haveReadP.textContent = "✖️ Not read";
        }

        const removeB = document.createElement("button");
        removeB.id = "remove-b";
        removeB.textContent = "Remove";

        bookCard.appendChild(titleP);
        bookCard.appendChild(authorP);
        bookCard.appendChild(pagesP);
        bookCard.appendChild(haveReadP);
        bookCard.appendChild(removeB);

        bookContainer.appendChild(bookCard);

    }
}
