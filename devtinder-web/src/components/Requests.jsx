import axios from "axios";
import { BASE_URL } from "../Constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRequests, removeRequets } from "../utils/requestsSlice";

const Requests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.requests);
  console.log("from store", requests);
  const getRequests = async () => {
    const requests = await axios.post(
      BASE_URL + "/user/request/received",
      {},
      { withCredentials: true }
    );
    console.log("requests", requests?.data?.requests);
    dispatch(addRequests(requests?.data?.requests));
  };

  const reviewRequest = async (id, status) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/review/" + status + "/"+ id,
        {},
        { withCredentials: true }
      );
      dispatch(removeRequets(id))
    } catch (err) {
      console.log("Error in request accept/reject", err);
    }
  };

  useEffect(() => {
    getRequests();
  }, []);

  if(!requests) return;

  if(requests.length === 0){
    return <h1>No requests found!!</h1>
  }

  return (
    <>
      <h1 className="text-center text-3xl mt-10">Connections</h1>
      <ul className="list bg-base-300 mx-auto mt-10 rounded-box shadow-md w-200 justify-between items-center flex">
        {requests?.map((request, index) => {
          return (
            <li key={request._id} className="list-row">
              <div className="text-4xl font-thin opacity-30 tabular-nums">
                {index + 1}
              </div>
              <div>
                <img
                  className="size-30 rounded-box"
                  src={request?.fromUserId?.photoUrl}
                />
              </div>
              <div className="list-col-grow">
                <div>
                  {request?.fromUserId?.firstName +
                    " " +
                    request?.fromUserId?.lastName}
                </div>
                <div className="text-xs uppercase font-semibold opacity-60">
                  {request?.fromUserId?.about}
                </div>
              </div>
              <button className="btn btn-primary" onClick={()=> reviewRequest(request?._id,"accepted") }>Accept</button>
              <button className="btn btn-secondary" onClick={()=> reviewRequest(request?._id,"rejected") }>Reject</button>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default Requests;
