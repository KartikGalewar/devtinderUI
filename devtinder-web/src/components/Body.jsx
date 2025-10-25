import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import axios from "axios";
import { BASE_URL } from "../Constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";

const Body = () => {
  const user = useSelector((store)=>store.user);
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const fetchUser = async () => {
    if(user){
      return
    }
    try {
    const res = await axios.get(BASE_URL+"/profile/view",{ withCredentials:true })
    console.log("res",res.data)
     dispatch(addUser(res.data));
    }catch(err){
      if(err.status === 401){
        navigate("/login")
      }
      console.log("error",err)
    }
      
  }

  useEffect(()=>{
    if(!user)
      fetchUser();
    
    
  },[])

  return (
    <>
      <Navbar />
      <Outlet/>
    </>
  );
};

export default Body;
