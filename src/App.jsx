import { use, useState } from "react";

function App() {

  const [inp, setInp] = useState("")
  const [color, setColor] = useState("COLOR PREVIEW")
  const [desh, setDesh] = useState("---")
  const [hex, setHex] = useState("#")

function callColorChange(e) {
  const value = "#" + e.target.value;

  setInp(value);
  setColor("");
  setDesh(value);
  setHex("")
}
  return (
      <div className="container">
        <div className="card">

          <div className="header">
            <span className="tag">COLOR TOOL</span>
            <h1>Color Studio</h1>
            <p>Explore and preview your favorite colors.</p>
          </div>

          <div className="content">
            <label for="color">Enter Color Code</label>

            <div className="input-box">
              <span>{hex}</span>
              <input type="text" id="color" placeholder="Enter HEX color..." value={inp} onChange={callColorChange} />
            </div>

            <div className="preview" style={{background:inp}}>
              <span>{color}</span>
            </div>

            <div className="color-info">
              <div>
                <p>Selected Color</p>
                <h2>{desh}</h2>
              </div>

              <div className="color-icon">
                <span>HEX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

export default App;
