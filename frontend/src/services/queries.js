export const BOOKS_BY_GENRE_QUERY = `
  query BooksByGenre($genre: String!, $limit: Int) {
    booksByGenre(genre: $genre, limit: $limit) {
      id
      isbn
      title
      author
      genre
      totalCopies
      borrowedCopies
      availableCopies
      borrowers {
        userId
        name
        loanDate
        returnDate
      }
    }
  }
`;
