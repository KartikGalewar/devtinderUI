import { createSlice } from "@reduxjs/toolkit";

const requestsSlice = createSlice({
    name: "requestsReducer",
    initialState: null,
    reducers:{
        addRequests(state,action) {
            return action.payload
        },
        removeRequets(state,action){
            return state.filter(s=> s._id !== action.payload)
        }
    }
})

export const {addRequests,removeRequets} = requestsSlice.actions;

export default requestsSlice.reducer