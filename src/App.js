import React from "react";
import Greeting from "./Greeting";
import Counter from "./Counter";
import Clock from "./Clock";
import PersonCard from "./PersonCard";
import HelloForm from "./HelloForm";

const App = () => {
  const people = [
    { name: "Иван Иванов", avatar: "https://i.pravatar.cc/100?img=1", phone: "123-456", email: "ivan@mail.com" },
    { name: "Мария Петрова", avatar: "https://i.pravatar.cc/100?img=2", phone: "987-654", email: "maria@mail.com" }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Demo Project</h1>
      <Greeting />
      <Counter />
      <Clock />
      <div>
        {people.map((person, index) => (
          <PersonCard key={index} {...person} />
        ))}
      </div>
      <HelloForm />
    </div>
  );
};

export default App;
