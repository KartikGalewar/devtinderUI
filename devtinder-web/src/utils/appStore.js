import { configureStore } from "@reduxjs/toolkit";
import user from "./userSlice"
import feed from "./feedSlice";
import connectionsReducer from "./connectionsSlice";
import requetsReducer from "./requestsSlice"

const appStore = configureStore({
    reducer:{user,feed,
        connections:connectionsReducer,
        requests: requetsReducer
    }
})

export default appStore;