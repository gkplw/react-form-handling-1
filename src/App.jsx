import { useState } from "react";
import "./App.css";

function App() {
  const [greeting, setGreeting] = useState("Greeting Message");
  const [inputText, setInputText] = useState("");

  function handleSubmit (e){
    e.preventDefault();
    setGreeting(inputText);
  };


  return (
    <div className="App">
      <div className="greeting-container">{greeting}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" value={inputText} onChange={(e) => setInputText(e.target.value)}/>
      </div>

      <div className="buttons">
        <button type="submit" onClick={handleSubmit}>Update text</button>
      </div>
    </div>
  );
}

export default App;
