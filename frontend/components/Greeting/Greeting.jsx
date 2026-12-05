import { useState } from "react";

export default function Greeting() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  console.log(name);
  console.log(age);
  console.log(email);
  console.log(password);
  const handleSubmit = () => {
    localStorage.setItem("name", name);
    localStorage.setItem("age", age);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    alert("Submitted successfully");
    setName("");
    setAge(0);
    setEmail("");
    setPassword("");
  };
  return (
    <>
      <h1>Hello, {name}!</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter your age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit" onClick={() => handleSubmit()}>
        Submit
      </button>
    </>
  );
}
