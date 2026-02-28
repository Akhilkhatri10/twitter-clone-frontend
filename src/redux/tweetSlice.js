import { createSlice } from "@reduxjs/toolkit";

const tweetSlice = createSlice({
    name: "tweet",
    initialState: {
        tweets: null,
        refresh: false,
        isActive: true,
        loadingTweets: false
    },
    reducers: {
        getAllTweets: (state, action) => {
            state.tweets = action.payload;
        },
        getRefresh: (state) => {
            state.refresh = !state.refresh;
        },
        getIsActive: (state, action) => {
            state.isActive = action.payload;
        },
        setTweetsLoading: (state, action) => {
            state.loadingTweets = action.payload;
        },
        addTweet: (state, action) => {
            if (state.tweets) {
                state.tweets.unshift(action.payload);
            } else {
                state.tweets = [action.payload];
            }
        },
    }
});

export const { getAllTweets, getRefresh, getIsActive, setTweetsLoading, addTweet } = tweetSlice.actions;
export default tweetSlice.reducer;