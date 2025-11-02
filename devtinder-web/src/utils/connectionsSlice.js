import { createSlice } from "@reduxjs/toolkit";

const connectionSlice = createSlice({
    name:"connectionsReducer",
    initialState:null,
    reducers: {
        addConnections(state,action){
            return action.payload
        },
        removeConnections(){
            return null
        }
    }
});

export const {addConnections,removeConnections} = connectionSlice.actions;

export default connectionSlice.reducer