import React, { useState } from "react";
import { Link } from "react-router-dom";

function SignInPage() {
  const [UserName, setUserName] = useState("");
  
  const [UserFamily, setUserFamily] = useState("");
  const [Email, setEmail] = useState("");
  const [UserPassword1, setUserPassword1] = useState("");
  const [UserPassword2, setUserPassword2] = useState("");
  const [avatar, setAvatar] = useState("assets/images/testIcon.png");
  //   ------------- response section--------------
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

   const handleAvatarChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setAvatar(imageUrl);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Password validation
    if (UserPassword1 !== UserPassword2) {
      setMessage("Passwords do not match!");
      setIsSuccess(false);
      return;
    }

    // Data to send
    const userData = {
      Name: UserName,
      Email: UserFamily,
      Password: UserPassword1,
    };
    console.log(`userData is \n\t ${JSON.stringify(userData)}`);

    try {
      setLoading(true);
      setMessage("");

      // Send request to backend
      const response = await fetch("http://localhost:5074/home", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });
      console.log(`responsesasa is \n\t ${response}`);

      // Receive backend response
      const data = await response.json();
      console.log(`response is \n\t ${data}`);

      // Check response status
      if (!response.ok) {
        throw new Error(data.message || "Request failed!");
      }

      // Success
      setMessage(data.message || "Registration successful!");
      setIsSuccess(true);
    } catch (error) {
      // Error handling
      setMessage(error.message || "Server connection failed!"); //=> faild to fetch
      setIsSuccess(false);
    } finally {
      // Stop loading
      setLoading(false);
      console.log("finaly" + message);
    }
  };
  return (
    <div class="w-full h-1/2 md:min-h-4/5 flex-col-center relative  bg-Body ">
      <TopCircle />

      <div class="form_Container z-20 w-80 md:min-w-1/2 h-full md:h-2/3     bg-DarkHeaderColor light:bg-LightHeaderColor shadow-2xl shadow-red-400/60  flex-col-center ring-1 ring-gray-400 rounded-sm relative ">
        <div className="flex justify-center absolute -top-10 gap-2">
          <img
            src={avatar}
            className="size-20 m-auto px-1 bg-Light-Gradiant ring-2 ring-LightHeaderColor/50 rounded-full"
            alt="Avatar"
            id="Icon"
          />

          <label htmlFor="avatar">
            <img
              src="assets/icons/edit-draw-svgrepo-com.svg"
              alt="Edit icon"
              className="size-5"
            />
          </label>

          <input
            type="file"
            id="avatar"
            name="avatar"
            accept="image/png, image/jpeg"
            className="hidden"
            onChange={handleAvatarChange}
          />
        </div>

        <form
          id="form"
          onSubmit={handleSubmit}
          name="MainForm"
          className="flex flex-col md:grid  md:h-auto md:min-h-1/2   *:bg-Body/50 grid-cols-1 md:grid-cols-2  grid-rows-5 md:grid-rows-3  justify-center
            gap-3
            "
          action="POST"
          method="POST"
        >
          <input
            class="px-5 py-3 w-full ring-1 ring-blue-300 rounded-md "
            type="text"
            name="userName"
            placeholder="userName"
            id="userName"
            onChange={(e) => setUserName(e.target.value)}
          />
          <input
            class="px-5 py-3 ring-1 ring-blue-300 rounded-md "
            type="text"
            name="userFamily"
            placeholder="userFamily"
            id="userFamily"
            onChange={(e) => setUserFamily(e.target.value)}
          />
          <input
            className="px-5 w-full py-3 ring-1 col-span-2 ring-blue-300 rounded-md"
            type="Email"
            name="Email"
            id="Email"
            placeholder="Email"
            // value={Email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="current-password"
            required
          />
          <input
            class="px-5 py-3 ring-1 ring-blue-300 rounded-md "
            type="text"
            name="password1"
            id="password1"
            placeholder="password"
            onChange={(e) => setUserPassword1(e.target.value)}
          />
          <input
            class="px-5 py-3 ring-1 ring-blue-300 rounded-md "
            type="text"
            name="password2"
            id="password2"
            placeholder="repeat password"
            required
            onChange={(e) => setUserPassword2(e.target.value)}
          />
          <button
            class="px-2   py-2 ring-1 col-span-2  ring-blue-300 rounded-md "
            type="submit"
            id="btn"
            disabled={loading}

            // onClick={e=>{Validation(e)}}
          >
            {loading ? "Please wait..." : "Submit"}
          </button>
        </form>
        {message && (
          <p
            className={isSuccess ? "text-green-500 mt-4" : "text-red-500 mt-4"}
          >
            {message}
          </p>
        )}
      </div>
      <BgColorItems />
      <BottomCircle />
    </div>
  );
}

function TopCircle() {
  return (
    <div
      class="Big_circles w-1/2  h-auto flex-center absolute 
            -right-5 -top-10 md:right-0 md:top-0  "
    >
      <div class="circles size-36 bg-Light-Gradiant light:bg-Dark-Gradiant  animate-bounce rounded-full  shadow-sm shadow-red-400"></div>
    </div>
  );
}
function BottomCircle() {
  return (
    <div class="Big_circles w-1/2 z-50 h-auto justify-center flex items-end   absolute hidden md:flex left-1  -bottom-8 animate-bounce ">
      <div class="circles size-36 bg-Light-Gradiant light:bg-Dark-Gradiant rounded-full"></div>
    </div>
  );
}

function BgColorItems() {
  return (
    <div
      class="flex-center gap-x-4 **:ring-1 **:ring-gray-300 **:w-5 **:h-5 **:rounded-full absolute -bottom-2.5 "
      id="colorsBox"
    >
      <div class="bg-red-400" id="red"></div>
      <div class="bg-blue-400" id="blue"></div>
      <div class="bg-pink-400" id="pink"></div>
      <div class="bg-purple-400" id="purple"></div>
    </div>
  );
}
export default SignInPage;
