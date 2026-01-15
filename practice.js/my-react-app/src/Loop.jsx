function Hello() {
  const user = ["new user", "hello", "hello from up"];
  const College = ["iit", "nit", "sgvu", "iiit"];
  const Object = [
    {
      name: "anil",
      age: "29",
      id: 1,
    },
    {
      name: "anil",
      age: "29",
      id: 2,
    },
    {
      name: "anil",
      age: "29",
      id: 3,
    },
  ];
  return (
    <div>
      <h1>Loops in jsx with map function</h1>
      <table border="1">
        <thead>
          <tr>
            <td>Id</td>
            <td>name</td>
            <td>age</td>
          </tr>
        </thead>
        <tbody>
          {Object.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Dummy data </h2>
      <table border="1">
        <thead>
          <tr>
            <td>Id</td>
            <td>name</td>
            <td>age</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>anil</td>
            <td>29</td>
          </tr>
          <tr>
            <td>2</td>
            <td>anil</td>
            <td>29</td>
          </tr>
          <tr>
            <td>3</td>
            <td>anil</td>
            <td>29</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Hello;
