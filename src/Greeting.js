import React from "react";

const Greeting = () => {
  const hours = new Date().getHours();
  let greeting;

  if (hours < 12) greeting = "Good Morning";
  else if (hours < 18) greeting = "Good Afternoon";
  else greeting = "Good Night";

  return <h2>{greeting}</h2>;
};

export default Greeting;
