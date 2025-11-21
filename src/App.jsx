import Header from "./components/Header.jsx";
import { useState } from "react";
import UserCard from "./components/UserCard.jsx";
function App() {
  const [email,setEmail] = useState('');
  const [name,setName] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = { name, email, password };
    console.log(user);
    
    setUsers([...users, user]);

    setName('');
    setEmail('');
    setPassword('');

    console.log(users);
  }
  

  return (
    <>
      
      <Header name = {"Dexter"} course={"BSIT-3A"}/>
      <form onSubmit={handleSubmit} classname="grid grid cols-1 gap-2 items-start">

      <p className="text-lg font-medium">Name</p>
      <input type="name" name="name" className="border-2 border-gray-400 w-full max-w-md p-2 rounded-md mt-2" onChange={(e) => setName(e.target.value)} />

      <p className="text-lg font-medium">Email</p>
      <input type="email" name="email" className="border-2 border-gray-400 w-full max-w-md p-2 rounded-md mt-2" onChange={(e) => setEmail(e.target.value)} />

      <p className="text-lg font-medium">Password</p>
      <input type="password" name="password" className="border-2 border-gray-400 w-full max-w-md p-2 rounded-md mt-2" onChange={(e) => setPassword(e.target.value)} />
     <div className="pt-4 space-y-1">
     <h3 className="text-gray-700">{email}</h3>
     <h3 className="text-gray-700">{name}</h3>
     <h3 className="text-gray-700">{password}</h3>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md mt-4 hover:bg-blue-600">Submit</button>


      </form>
      
       <UserCard users={users} />

    </>

   

  )
}

export default App
