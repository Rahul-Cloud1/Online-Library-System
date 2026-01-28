import { createSlice } from "@reduxjs/toolkit";
import { dummyBooks } from "../data/dummyBooks";

// Redux slice for books
const booksSlice = createSlice({
  name: "books",
  initialState: {
    books: dummyBooks
  },
  reducers: {
    // Add new book at the beginning
    addBook: (state, action) => {
      state.books.unshift(action.payload);
    }
  }
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;
