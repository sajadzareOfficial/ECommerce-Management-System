
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LogInPage() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    setIsLoading(true);
    setMessage("");

    const userData = {
      Name: userName,
      Email: email,
      Password: password,
    };

    try {
      const response = await fetch("http://localhost:5074/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        setMessage(
          data?.message || `Login failed. Status: ${response.status}`
        );
        return;
      }

      setMessage("Login successful!");

      console.log("Server response:", data);

      // navigate("/");
    } catch (error) {
      console.error("Login error:", error);
      setMessage("Cannot connect to the server!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-1/2 md:min-h-4/5 flex-center relative bg-Body">

      <div className="form_Container z-20 w-80 md:min-w-1/2 md:min-h-96 h-full md:h-2/3 bg-DarkHeaderColor light:bg-LightHeaderColor shadow-2xl shadow-red-400/60 flex-col-center ring-1 ring-gray-400 rounded-sm relative">

        <div className="flex justify-center absolute top-4 gap-2">
          <h1 className="text-4xl">Log in</h1>
        </div>

        <form
          id="form"
          onSubmit={handleSubmit}
          name="MainForm"
          className="flex flex-col md:grid md:h-auto md:min-h-1/2 *:bg-Body/50 grid-cols-1 md:grid-cols-2 grid-rows-5 md:grid-rows-3 justify-center gap-3"
        >
          <input
            className="px-5 py-3 w-full ring-1 ring-blue-300 rounded-md"
            type="text"
            name="userName"
            placeholder="Username"
            id="userName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />

          <input
            className="px-5 py-3 w-full ring-1 ring-blue-300 rounded-md"
            type="email"
            name="Email"
            placeholder="Email"
            id="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="px-5 w-full py-3 ring-1 col-span-2 ring-blue-300 rounded-md"
            type="password"
            name="password"
            id="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <button
            className="px-2 py-2 ring-1 col-span-2 ring-blue-300 rounded-md disabled:opacity-50"
            type="submit"
            id="btn"
            disabled={isLoading}
          >
            {isLoading ? "Please wait..." : "Submit"}
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center">
            {message}
          </p>
        )}

      </div>

      <Link
        to="/signIn"
        className="text-2xl bg-blue-300 py-2.5 px-2 rounded-sm"
      >
        SignIn
      </Link>

    </div>
  );
}

export default LogInPage;
