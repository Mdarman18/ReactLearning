// ==-------Debouncing----==============

// import React, { useEffect, useState } from "react";

// const App = () => {
//   const [input, setInput] = useState("");

//   const [data, setData] = useState(null);

//   useEffect(() => {
//     if (!input) return;
// // Debouncing mein Input mein Type hone ke baad hi api call hogi .........
//     const timer = setTimeout(() => {
//       // 👇 API CALL (debounced)
//       fetch(`https://official-joke-api.appspot.com/random_joke`)
//         .then((res) => res.json())
//         .then((result) => {
//           console.log("API called");
//           setData(result);
//         })
//         .catch((err) => console.log(err));
//     }, 1000);

//     // 🔥 debounce cleanup
//     return () => {
//       clearTimeout(timer);
//     };
//   }, [input]);
//   return (
//     <div>
//       <h1>Hello Ji....</h1>
//       <input
//         type="text"
//         placeholder="Enter The Number"
//         onChange={(e) => setInput(e.target.value)}
//       />
//       <br />
//       <br />
//       <h1>{input}</h1>
//       <h3>Input: {input}</h3>

//       {data && (
//         <div>
//           <p>
//             <b>{data.setup}</b>
//           </p>
//           <p>{data.punchline}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default App;

//=============---------- Throttlling-------=======

import React, { useEffect, useRef, useState } from "react";

const App = () => {
  const [input, setInput] = useState("");

  const [data, setData] = useState(null);
  const isThrottling = useRef(false);

  useEffect(() => {
    if (isThrottling.current) return;

    //  Throttling mein ek fixed timeIntertvel ke baad hi api call hogi .........
    fetch(`https://official-joke-api.appspot.com/random_joke`)
      .then((res) => res.json())
      .then((result) => {
        console.log("API called");
        setData(result);
      })
      .catch((err) => console.log(err));

    setTimeout(() => {
      isThrottling.current = false; // allow next call
    }, 500);
  }, [input]);
  return (
    <div>
      <h1>Throttled API Call</h1>

      <input
        type="text"
        placeholder="Type something..."
        onChange={(e) => setInput(e.target.value)}
      />

      <h3>Input: {input}</h3>

      {data && (
        <div>
          <p>
            <b>{data.setup}</b>
          </p>
          <p>{data.punchline}</p>
        </div>
      )}
    </div>
  );
};

export default App;
