import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../Constants";

const Login = () => {
  const [email, setEmail] = useState("elon@gmail.com");
  const [password, setPassword] = useState("elon@123");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const user = await axios.post(
        BASE_URL + "/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      dispatch(addUser(user.data));
      return navigate("/");
    } catch (err) {
      setError(err?.response?.data?.Error || "something went wrong");
      console.log("error", err);
    }
  };

  return (
    <>
      <div className="card bg-base-300 w-96 shadow-sm mx-auto my-10">
        <div className="card-body">
          <h2 className="card-title justify-center">Log In</h2>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="text"
              className="input"
              placeholder="Type here"
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="text"
              className="input"
              placeholder="Type here"
            />
          </fieldset>
          {error && <p className="text-red-500">{error}</p>}
          <div className="card-actions justify-end">
            <button className="btn btn-primary" onClick={handleLogin}>
              Log In
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
