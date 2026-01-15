import React from "react";

const Chlid = React.memo((props) => {
  console.log("hello");

  return (
    <div>
      <button onClick={props.Click}>{props.buttonClick}</button>
    </div>
  );
});

export default Chlid;
