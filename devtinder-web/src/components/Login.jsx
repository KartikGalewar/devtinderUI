import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../Constants";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, SetLastName] = useState("");
  const [error, setError] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const payload = isLogin
    ? { email, password }
    : { email, password, firstName, lastName };

  const handleLogin = async () => {
    try {
      const user = await axios.post(
        `${BASE_URL}${isLogin ? "/login" : "/signup"}`,
        payload,
        {
          withCredentials: true,
        }
      );
      dispatch(addUser(user.data));
      if (isLogin) {
        return navigate("/");
      } else {
        
        return navigate("/profile");
      }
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

          {!isLogin ? (
            <>
              {" "}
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
                  onChange={(e) => SetLastName(e.target.value)}
                  type="text"
                  className="input"
                  placeholder="Type here"
                />
              </fieldset>{" "}
            </>
          ) : (
            <></>
          )}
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
          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={handleLogin}>
              {isLogin ? "Log In" : "Sign Up"}
            </button>
          </div>
          <p
            className="flex justify-center cursor-pointer mt-2 hover:underline"
            onClick={() => setIsLogin((value) => !value)}
          >
            {!isLogin ? "Existing user ! login here" : "New User! sign up here"}
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
