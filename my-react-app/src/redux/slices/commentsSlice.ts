import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Comment {
  id: string;
  name: string;
  image: string;
}

interface initialState {
  comments: Comment[];
}

const initialState: initialState = {
  comments: [],
};

export const CommentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    setDigimon: (state, action: PayloadAction<Comment[]>) => {
      state.comments = action.payload;
    },
    addDigimon: (state, action: PayloadAction<Comment>) => {
      state.comments = [...state.comments, action.payload];
    },
  },
});

export const { setDigimon, addDigimon } = CommentsSlice.actions;
export default CommentsSlice.reducer;
