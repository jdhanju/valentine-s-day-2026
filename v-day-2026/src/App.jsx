import { useState } from 'react'
import './App.css'
import dog from './assets/teddy-bear.png';
import yayGif from './assets/office.gif';

function App() {

  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);

const params = new URLSearchParams(window.location.search);
const name = params.get("name") || "[name]";


  function handleYes(){
    setAccepted(true);
  }

  function moveNoButton() {
    const main = document.querySelector("main");
    const rect = main.getBoundingClientRect();

    const buttonWidth = 120;
    const buttonHeight = 50;

    const newX = Math.random() * (rect.width - buttonWidth);
    const newY = Math.random() * (rect.height - buttonHeight);

    setHasMoved(true);
    setNoPos({ x: newX, y: newY });
  }

  return (
    <>
      <main>
        <img id="icon" src={dog} alt="teddy bear" />

        {!accepted ? (
          <>
            <h1 id="name">{name} will you be my valentine?</h1>

            <div className="buttons">
              <button className="yesBtn" onClick={handleYes}>
                Yes
              </button>

              {/* Placeholder keeps layout stable */}
              {hasMoved && (
                <div style={{ width: 120, height: 50 }}></div>
              )}

              <button
                className="noBtn"
                onMouseEnter={moveNoButton}
                style={
                  hasMoved
                    ? {
                        position: "absolute",
                        left: noPos.x,
                        top: noPos.y
                      }
                    : {}
                }
              >
                No
              </button>
            </div>
          </>
        ) : (
          <>
            <h1>YAY! ❤️</h1>
            <img id="gif" src={yayGif} alt="celebration" />
          </>
        )}
      </main>

      <footer>
        <a href="https://www.flaticon.com/free-icons/teddy-bear">
          Teddy bear icons created by Freepik - Flaticon
        </a>
      </footer>
    </>
  )
}

export default App
