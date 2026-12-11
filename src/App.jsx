import reactLogo from "./assets/react.svg";
import Dictionary from "./Dictionary";
import "./Dictionary.css"
import './App.css'

function App() {

  return (
   
        <div className="App">
         <div className="container">
          <header className = "App-header">   
          <img src={reactLogo} className="App-logo img-fluid" alt="React logo" />
          <h1>📚 Dictionary</h1>
          </header>

          <main>
            <Dictionary defaultkeyword="sunset"/>
          </main>
        <footer className="App-footer text-center">
          This project was coded by Sandhya Ellis. It is available on <a href="https://github.com/sandye604x/Dictionary-project" target="_blank">GitHub</a> and hosted on <a href="https://dashboard.render.com/" target="_blank"> Render</a>.
        </footer>
        </div> 
      </div>    
  );
}

export default App
