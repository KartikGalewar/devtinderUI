import axios from "axios";
import { useState } from "react";
import { BASE_URL } from "../Constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import UserCard from "./UserCard";

const EditProfile = ({ user }) => {
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [age, setAge] = useState(user.age);
  const [gender, setGender] = useState(user.gender);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [about, setAbout] = useState(user.about);
  const [showToast,setShowToast] = useState(false);

  const handleEditProfile = async () => {
    
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          age,
          gender,
          photoUrl,
          about,
        },
        { withCredentials: true }
      );

      dispatch(addUser(res?.data?.data));
      setShowToast(true);
      setInterval(()=>{
        setShowToast(false);
      },3000)
      console.log(res);
    } catch (err) {
      console.log("Error", err);
    }
  };

  return (
    <div className="flex justify-center">
      <div className="flex justify-center my-10 mr-20">
        <div className="card bg-base-300 w-96 shadow-sm mx-auto">
          <div className="card-body">
            <h2 className="card-title justify-center">Edit Profile</h2>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">First Name</legend>
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                type="text"
                className="input"
                placeholder="Type here"
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Last Name</legend>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                type="text"
                className="input"
                placeholder="Type here"
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Age</legend>
              <input
                value={age}
                onChange={(e) => setAge(e.target.value)}
                type="text"
                className="input"
                placeholder="Type here"
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Gender</legend>
              <input
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                type="text"
                className="input"
                placeholder="Type here"
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Photo Url</legend>
              <input
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                type="text"
                className="input"
                placeholder="Type here"
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">About</legend>
              <input
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                type="text"
                className="input"
                placeholder="Type here"
              />
            </fieldset>

            <div className="card-actions justify-end">
              <button className="btn btn-primary" onClick={handleEditProfile}>
                Update Profile
              </button>
            </div>
          </div>
        </div>
      </div>
      <UserCard user={{ firstName, lastName, age, gender, photoUrl, about }} />
     
     { showToast && <div className="toast toast-top toast-end">
        <div className="alert alert-success">
          <span>Profile updated successfully.</span>
        </div>
      </div>}

    </div>
  );
};

export default EditProfile;
