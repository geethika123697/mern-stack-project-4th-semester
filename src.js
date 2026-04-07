import React from "react";
import Notes from "./components/Notes";
import AddNote from "./components/AddNote";

function App() {
  return (
    <div>
      <h1>Notes App</h1>
      <AddNote />
      <Notes />
    </div>
  );
}

export default App;