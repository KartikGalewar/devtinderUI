import axios from "axios";
import { BASE_URL } from "../Constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionsSlice";



const Connections = () => {
  const dipatch = useDispatch();
  const connections = useSelector((store)=>store.connections)
//   console.log("connectionData",connectionData)
//   dipatch(addConnections(connectionData));

  const getConnections = async () => {
    const res = await axios.get(BASE_URL + "/user/connections", {
      withCredentials: true,
    });
    console.log("res in connections", res?.data?.data);
    dipatch(addConnections(res?.data?.data));
  };

  useEffect(() => {
    getConnections();
  }, []);

  return (
    <>
      <h1 className="text-center text-3xl mt-10">Connections</h1>
      <ul className="list bg-base-300 mx-auto mt-10 rounded-box shadow-md w-200">
     {
        connections?.map((connection)=>{
            return <li key={connection._id} className="list-row">
          <div className="text-4xl font-thin opacity-30 tabular-nums">01</div>
          <div>
            <img
              className="size-10 rounded-box"
              src={connection?.photoUrl}
            />
          </div>
          <div className="list-col-grow">
            <div>{connection?.firstName +" "+connection?.lastName}</div>
            <div className="text-xs uppercase font-semibold opacity-60">
              {connection?.about}
            </div>
          </div>
        </li>

        })
       
     }
      </ul>
      
    </>
  );
};

export default Connections;
