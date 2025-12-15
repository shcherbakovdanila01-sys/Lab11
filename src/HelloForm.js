import React, { useState } from "react";

const HelloForm = () => {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Hello {text}</h2>
      <input type="text" onChange={(e) => setText(e.target.value)} placeholder="Введите текст" />
    </div>
  );
};

export default HelloForm;
