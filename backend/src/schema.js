import { buildSchema } from 'graphql';
import { getGenres, getBooksByGenre } from './services.js';

export const schema = buildSchema(`
  type Borrower {
    userId: ID!
    name: String!
    loanDate: String!
    returnDate: String!
  }

  type Book {
    id: ID!
    isbn: String!
    title: String!
    author: String!
    genre: String!
    totalCopies: Int!
    borrowedCopies: Int!
    availableCopies: Int!
    borrowers: [Borrower!]!
  }

  type Query {
    genres: [String!]!
    booksByGenre(genre: String!, limit: Int = 10): [Book!]!
  }
`);

export const rootValue = {
  genres: () => getGenres(),
  booksByGenre: ({ genre, limit }) => getBooksByGenre(genre, limit),
};
