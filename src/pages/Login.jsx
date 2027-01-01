import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import { getUsersApi } from "../api/Api";
import { userValidate } from "../api/Auth";

const Login = () => {
  const [loginFormData, setLoginFormData] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginFormData((loginFormData) => ({
      ...loginFormData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const response = await userValidate(
      loginFormData.username,
      loginFormData.password,
    );
    if (response.users) {
      navigate("/home");
    } else {
      alert("wrong");
    }

    // const response = await getUsersApi();
    // const user = response.data.find(
    //   (user) =>
    //     user.username === loginFormData.username &&
    //     user.password === loginFormData.password,
    // );
    // if (user) {
    //   localStorage.setItem("isLoggedIn", "true");
    //   navigate("/home");
    // } else {
    //   alert("Wrong username or password!");
    // }
  };
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#2f3541] px-4 py-8">
      <div className="w-full max-w-95">
        <img
          src="https://www.thepartfinder.ae/assets/website/pf-uae/images/logo-footer.webp"
          alt="Partfinder UAE"
          className="h-12.5 w-auto block mx-auto"
        />
        <p className="text-neutral-400 mt-5 mb-10 text-center">
          Dear user, log in to access the admin area!
        </p>

        <form onSubmit={handleLogin}>
          <div className="flex h-11.25 items-center rounded bg-[#373d49]">
            <span className="flex w-10.5 shrink-0 justify-center text-[#5c5f66]">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5"
              >
                <circle cx="12" cy="7" r="5.5" />
                <path d="M8.5 11h7v3.5c4 .8 7 2.5 7 4.5v3h-21v-3c0-2 3-3.7 7-4.5z" />
              </svg>
            </span>
            <input
              id="username"
              name="username"
              value={loginFormData.username}
              type="text"
              placeholder="Username"
              required
              onChange={handleChange}
              className="h-10 min-w-0 flex-1 rounded-r-sm bg-[#e8f0fe] px-3 text-md text-black outline-none ring-2 ring-[#e8f0fe] focus:ring-2 focus:ring-[#ff9600]"
            />
          </div>

          <div className="mt-5 flex h-11.25 items-center rounded bg-[#373d49]">
            <span className="flex w-10.5 shrink-0 justify-center text-[#5c5f66]">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5"
              >
                <path
                  fillRule="evenodd"
                  d="M15.5 1a7.5 7.5 0 1 1-2.3 14.6L11 18H8v3l-2 2H1v-5l7.4-7.4A7.5 7.5 0 0 1 15.5 1zm2 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"
                />
              </svg>
            </span>
            <input
              id="password"
              name="password"
              value={loginFormData.password}
              type="password"
              placeholder="Password"
              required
              onChange={handleChange}
              className="h-10 min-w-0 flex-1 rounded-r-sm bg-[#e8f0fe] px-3 text-md text-black outline-none ring-2 ring-[#e8f0fe] focus:ring-2 focus:ring-[#ff9600]"
            />
          </div>

          <button
            type="submit"
            className="mt-5 flex h-12.75 w-full items-center justify-between rounded-sm bg-[#ff9600] pl-5 pr-6 text-sm text-white hover:bg-[#e68700]"
          >
            <span>Login In</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="h-4 w-4"
            >
              <path d="M9 7V3h12v18H9v-4" />
              <path d="M2 12h13M11 7l5 5-5 5" />
            </svg>
          </button>
        </form>

        <div className="mt-15 text-center">
          <a
            href="#"
            className="text-sm text-[#ccc] hover:text-white hover:underline"
          >
            Forgot your password?
          </a>
        </div>
      </div>
    </main>
  );
};

export default Login;
