import { useState } from "react";

function GuestBook() {
  const [waves, setWaves] = useState(0);
  const [name, setName] = useState("");

  let greeting = "Welcome, Visitor!";
  if (name != "") {
    greeting = "Hi, " + name + "! Thanks so much for visiting my portfolio :)";
  }

  return (
    <main>
      <h1>Guestbook</h1>
      <p>Hi there! Thanks for visiting my portfolio. Feel free to leave a wave or say hello before you go!</p>

      <div className="card">
        <button onClick={() => setWaves(waves + 1)}>👋 Say Hello / Wave</button>
        <p>Total Waves: {waves}</p>
      </div>

    <div className="card">
        <label>Your name</label>
          <input
             type="text"
             value={name}
             onChange={(e) => setName(e.target.value)}
             />
        <p>{greeting}</p>
    </div>
      
    </main>
  );
}

export default GuestBook;