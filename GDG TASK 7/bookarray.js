var books = [
    { title: "The Alchemist", author: "Paulo Coelho", year: 1988, rating: 8 },
    { title: "Harry Potter", author: "J.K. Rowling", year: 1997, rating: 9 },
    { title: "Learn JS", author: "John Doe", year: 2020, rating: 4 },
]

// Array of book titles
var bookTitles = []
for (var i = 0; i < books.length; i++) {
    bookTitles.push(books[i].title)
}
console.log("Book Titles:", bookTitles)

// Array of books with rating > 5
var highRatedBooks = []
for (var i = 0; i < books.length; i++) {
    if (books[i].rating > 5) {
        highRatedBooks.push(books[i])
    }
}
console.log("Books with rating > 5:", highRatedBooks)