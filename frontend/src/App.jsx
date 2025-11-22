import { useState } from "react";
import Header from "./components/Header";
import UserCards from "./components/UserCards";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);

  const hundleSubmit = (e) => {
    e.preventDefault();

    const user = { name, email, password };

    setUsers([...users, user]);
    setName("");
    setEmail("");
    setPassword("");
    console.log(users);
  };

  return (
    <>
      <Header name={"Ferrer"} course={"BSIT"}></Header>
      <form onSubmit={hundleSubmit} action="">
        <section className="pl-2 pr-20 p-5 ml-55 mr-55 border-2 bg-purple-500">
          <section className="flex justify-center ml- mr-70 m-4 gap-1 p-4">
            <h2>Name:</h2>
            <input
              type="text"
              name="name"
              onChange={(e) => setName(e.target.value)}
              className="border-2 border-black hover:bg-gray-300"
            />
            <h2>Email:</h2>
            <input
              type="text"
              name="email"
              className="border-2 border-black  hover:bg-gray-300"
              onChange={(e) => setEmail(e.target.value)}
            />
            <h2>Password:</h2>
            <input
              type="text"
              name="password"
              onChange={(e) => setPassword(e.target.value)}
              className="border-2 border-black hover: hover:bg-gray-300"
            />
          </section>

          <section>
            <h3 className="mt-2 p-2 text-white"> Name: {name}</h3>
            <h3 className="mt-2 p-2 text-white"> Email: {email}</h3>
            <h3 className="mt-2 p-2 text-white">
              Password:{" "}
              <a href="" className="underline">
                {password}
              </a>
            </h3>
          </section>

          <section>
            <button
              type="submit"
              className=" pt-2 pb-2 pr-3 pl-3 m-3 bg-green-700 rounded-lg"
            >
              Save
            </button>
          </section>
        </section>
      </form>

      <UserCards users={users} />
    </>
  );
}

export default App;
