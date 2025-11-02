import axios from "axios";
import { BASE_URL } from "../Constants";
import { useDispatch } from "react-redux";
import { removeFromFeed } from "../utils/feedSlice";

const UserCard = ({ user }) => {
  console.log("user in user card",user)
  const dispatch = useDispatch()
  const handleSendRequest = async (status, id) => {
    try {
      console.log("user card",status,id);
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + id,
        {},
        { withCredentials: true }
      );
    dispatch(removeFromFeed(id))
      console.log("sent request",res);
    } catch (err) {
      console.log("Error", err);
    }
  };

  return (
    <>
      <div className="flex justify-center" key={user?._id}>
        <div className="card bg-base-300 w-96 shadow-sm flex justify-center mx-auto mt-10">
          <figure>
            <img src={user?.photoUrl} alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {user?.firstName + " " + user?.lastName}
              <div className="badge badge-secondary">{user?.age}</div>
            </h2>
            <p className="m-0">
              {user?.about ||
                "A card component has a figure, a body part, and inside body there are title and actions parts"}
            </p>
            <div className="card-actions">
              {user?.skills?.map((skill) => (
                <div className="badge badge-outline">{skill}</div>
              ))}
            </div>
            <div className="card-actions justify-center mt-2">
              <button className="btn btn-secondary mr-10" onClick={()=>handleSendRequest("ignored",user._id)}>ignore</button>
              <button className="btn btn-primary" onClick={()=>handleSendRequest("interested",user._id)}>interested</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserCard;
