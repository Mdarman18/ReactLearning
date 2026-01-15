import { useActionState } from "react";

export default function UseActon() {
  const [Data, action, pending] = useActionState;
  const Hndle = (prev, fromData) => {
    let user = fromData.get("user");
    let password = fromData.get("password");
    
  };

  return (
    <div>
      <h1>useAction Hook in React</h1>
      <form action={action}>
        <input type="text" placeholder="Enter Student user" name="user" />
        <br />
        <br />
        <input
          type="text"
          placeholder="Enter Student Password"
          name="Password"
        />
        <br />
        <br />
        <button>Submit Data</button>
      </form>
    </div>
  );
}
