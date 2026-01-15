
// import { useState } from "react";
// import Header from "./component/H";

// function App() {
//   // const SvedTheme = localStorage.getItem("theme") || "light";
//   // useEffect(() => {
//   //   localStorage.setItem("theme", theme);
//   // }, [theme]);
//   const [theme, setTheme] = useState("light");
//   const [name, setName] = useState("Arman");
//   const updateName = () => {
//     setName("Md Arman");
//   };

//   return (
//     <div
//       className={`min-h-screen ${
//         theme === "light" ? "text-black bg-slate-100" : "text-white bg-gray-800"
//       }`}
//     >
//       <Header
//         theme={theme}
//         setTheme={setTheme}
//         myName={name}
//         name={updateName}
//       />
//       <h1>{name}</h1>
//     </div>
//   );
// }

// export default App;
// import React, { useState } from "react";

// function App() {
//   const [input, setInput] = useState("");
//   const [bg, setBg] = useState("white");
//   function Click() {
//     if (input.trim() !== 0) {
//       setBg(input);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gray-200 flex  justify-center">
//       <div className=" flex my-6 flex-col ">
//         <div
//           style={{ backgroundColor: bg }}
//           className={`h-[300px] w-[400px]  `}
//         ></div>
//         <div className="my-8">
//           <input
//             value={input}
//             onChange={(e) => {
//               setInput(e.target.value);
//             }}
//             className="text-center w-full outline:none"
//             type="text"
//             name=""
//             id=""
//             placeholder="Enter The Color Name"
//           />
//         </div>

//         <button
//           onClick={Click}
//           style={{ backgroundColor: bg }}
//           className="h-[40px] w-full  rounded-3xl  cursor-pointer"
//         >
//           Click me
//         </button>
//       </div>
//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";
import Show from "./Show";

function App() {
  const [input, setInput] = useState("");
  const [d, setD] = useState([]);

  function Click() {
    setD((prev) => [...prev, input]);
    setInput("");
  }
  console.log(d);
  function Delete(idx) {
    setD((prev) => prev.filter((_, i) => i !== idx));
  }
  return (
    <div>
      {/* <Show /> */}
      <input
        type="text"
        value={input}
        placeholder="enter your ...."
        onChange={(e) => {
          setInput(e.target.value);
        }}
      />
      <br />
      <button onClick={Click}>Click Me</button>
      <br />
      {/* <h1>{d}</h1> */}
      {d.map((ele, idx) => (
        <div>
          <h1 key={idx}>{ele}</h1>
          <button onClick={() => Delete(idx)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
