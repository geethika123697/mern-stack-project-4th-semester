import React, { useState } from "react";
import axios from "axios";

function AddNote() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const addNote = async () => {
    await axios.post("http://localhost:5000/api/notes", {
      title,
      content,
    });
    window.location.reload();
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <textarea
        placeholder="Content"
        onChange={(e) => setContent(e.target.value)}
      />
      <br />
      <button onClick={addNote}>Add Note</button>
    </div>
  );
}

export default AddNote;