import React, { useEffect, useState } from "react";
import { MdSkipNext } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";
import { IoHeart } from "react-icons/io5";
const App = () => {
  const [joke, setJoke] = useState([]);
  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await fetch(
          "https://official-joke-api.appspot.com/random_joke"
        );
        const data = await res.json();
        if (data.type === "single") {
          setJoke(data.joke);
        } else {
          setJoke(`${data.setup} 😂 ${data.delivery}`);
        }
      } catch (error) {
        setJoke("Error fetching joke or api problem 😢");
        console.log(error);
      }
    };
    fetch();
  }, []);

  const Click = (e) => {
    e.preventDefault();
    window.location.reload();
  };
  return (
    <div className="min-h-screen bg-gray-300 flex justify-center">
      <div className="my-8   h-[200px] w-[550px] rounded-xl  shadow-4xl">
        <div>
          <h1 className="text-3xl text-center">{joke} </h1>
          <div className="flex justify-end mt-4">
            <button
              onClick={Click}
              className="flex justify-center h-[33px] text-md font-semibold text-white hover:text-gray-300 p-1 w-[90px] rounded-full bg-blue-400 cursor-pointer hover:bg-green-400 "
            >
              Next
              <MdSkipNext size={25} />
            </button>
          </div>
          <div className="flex justify-center space-x-10 my-3 ">
            <button className="flex justify-center h-[33px] text-[16px] font-semibold text-white hover:text-gray-800 p-1 w-[90px] rounded-full bg-blue-400 cursor-pointer hover:bg-blue-300">
              Like{" "}
              <IoHeart size={22} className="ml-1 my-[1px] hover:text-red-500" />
            </button>
            <button className="flex justify-center h-[33px] text-md font-semibold text-white  p-1 w-[90px] rounded-full bg-red-400 cursor-pointer hover:bg-red-600">
              Share{" "}
              <a href="https://www.instagram.com/only_arman18/?next=%2F">
                <FaInstagram
                  size={22}
                  className="ml-1 my-[1px] hover:text-red-500"
                />
              </a>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
