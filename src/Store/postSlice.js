import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    posts : []
}

const postsSlice = createSlice({
    name : "posts",
    initialState,
    reducers: {
        setPosts: (state,action) => {
            state.posts = action.payload
        },
        addPosts : (state,action) => {
            state.posts.unshift(action.payload);
        },
        updatePosts : (state,action) => {
            const index = state.posts.findIndex(post => post.$id === action.payload.$id);
            if(index !== -1){
                state.posts[index] = action.payload
            }
        },
        deletePost : (state,action) => {
            state.posts = state.posts.filter(post => post.$id !== action.payload)
        }
    }
})

export const {setPosts, updatePosts, addPosts, deletePost} = postsSlice.actions;

export default postsSlice.reducer;