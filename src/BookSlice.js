import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  books: [
     {
      id: 1,
      title: "Harry Potter and the Sorcerer’s Stone",
      author: "J.K. Rowling",
      price: "499",
    }
  ],
};

const bookSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.books.push(action.payload);
    },
    deleteBook: (state, action) => {
      state.books = state.books.filter(
        (book) => book.id !== action.payload
      );
    },
    updateBook: (state, action) => {
      const index = state.books.findIndex(
        (book) => book.id === action.payload.id
      );
      if (index !== -1) {
        state.books[index] = action.payload;
      }
    },
  },
});

export const { addBook, deleteBook, updateBook } = bookSlice.actions;
export default bookSlice.reducer;
