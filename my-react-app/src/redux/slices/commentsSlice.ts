import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Comment {
  id: string;
  name: string;
  image: string;
}

interface initialState {
  comments: Comment[];
  favorites: Comment[];
}

const initialState: initialState = {
  comments: [],
  favorites: [],
};

export const CommentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    setDigimon: (state, action: PayloadAction<Comment[]>) => {
      state.comments = action.payload;
    },
    addDigimon: (state, action: PayloadAction<Comment>) => {
      state.favorites = [...state.favorites, action.payload];
    },
  },
});

export const { setDigimon, addDigimon } = CommentsSlice.actions;
export default CommentsSlice.reducer;
