import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        user: null,
        otherUsers: null,
        profile: null,
        tweetCount: 0,
        loadingOtherUsers: false,
        loadingProfile: false
    },
    reducers: {
        // multiple actions
        getUser: (state, action) => {
            state.user = action.payload;
        },
        getOtherUsers: (state, action) => {
            state.otherUsers = action.payload;
        },
        getMyProfile: (state, action) => {
            state.profile = action.payload;
        },
        setProfile: (state, action) => {
            state.profile = action.payload;
        },
        setTweetCount: (state, action) => {
            state.tweetCount = action.payload;
        },
        setOtherUsersLoading: (state, action) => {
            state.loadingOtherUsers = action.payload;
        },
        setProfileLoading: (state, action) => {
            state.loadingProfile = action.payload;
        },
        followingUpdate: (state, action) => {
            // unfollow
            if (state.user.following.includes(action.payload)) {
                state.user.following = state.user.following.filter((itemId) => {
                    return itemId !== action.payload;
                })
            } else {
                // follow
                state.user.following.push(action.payload);
            }
        }
    }
});
export const { getUser, getOtherUsers, getMyProfile, setProfile, setTweetCount, setOtherUsersLoading, setProfileLoading, followingUpdate } = userSlice.actions;
export default userSlice.reducer;

