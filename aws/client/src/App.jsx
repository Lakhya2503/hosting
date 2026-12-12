import { use, useEffect, useState } from "react";
import { messageApi } from "./utils/api";

function App() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  console.log("message", messageApi);

  useEffect(() => {
    setError("");
    fetch(messageApi)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((error) => {
        setError(error.message);
        console.log("ERROR FETCHING MESSAGE", error);
      });
  }, []);

  return (
    <div className="bg-black h-screen flex justify-center items-center flex-col gap-5">
      <h1 className="text-xl text-red-500 font-bold rounded-2xl ">
        {error}
      </h1>
      <h1 className="text-4xl text-green-600 font-bold">
        Welcome to my hosting website
      </h1>
      <p className="text-xl text-pink-600">
        {message ? message : "data not found"}
      </p>
    </div>
  );
}

export default App;
