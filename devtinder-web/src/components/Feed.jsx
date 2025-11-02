import axios from "axios";
import { BASE_URL } from "../Constants";
import { useEffect, useState } from "react";
import UserCard from "./UserCard";
import { useDispatch } from "react-redux";
import { addFeed } from "../utils/feedSlice";

const Feed = () => {
   const [feed,setFeed] = useState([]);
   const dispatch = useDispatch();

   const fetchUserFeed = async () => {
       const res = await axios.get(BASE_URL+"/feed",{withCredentials:true});
       console.log("res",res.data)
       setFeed(res?.data);
       dispatch(addFeed(res?.data))
   }

   useEffect(()=>{
      fetchUserFeed();
   },[])

   if(!feed) return
   if(feed.length <= 0) return <h1>No new users found!</h1>

   return (
      <>
      {
         feed && <UserCard user={feed[0]}/>
      }
      </>
   )
}

export default Feed;