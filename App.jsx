
import React from "react";
import UserContext from "./UserContext";
import Parent from "./Parent";

function App() {
  const userData = {
    name: "Shreya",
    age: 20
  };

  return (
    <UserContext.Provider value={userData}>
      <div>
        <h1>Context API Example</h1>
        <Parent />
      </div>
    </UserContext.Provider>
  );
}

export default App;