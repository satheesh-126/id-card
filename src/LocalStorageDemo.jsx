import { useState, useEffect } from "react";

function LocalStorageDemo() {
  const [name, setName] = useState("");
    const [value, setValue] = useState("");

  const save = () => {
    if (name) {
      localStorage.setItem("username", name);
    }

    const savedName = localStorage.getItem("username");
    if (savedName){
        setValue(savedName);
    }
  };

  return (
    <div>
      <h2>use state Name: {name}</h2>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    <br />
      <button onClick={save}> save and view</button>
      <h2>Stored value: {value}</h2>
    </div>
  );
}

export default LocalStorageDemo;
