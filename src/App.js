import logo from './logo.svg';
import './App.css';
import Projects from "./Components/Projects";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#2b2f36",
        padding: "40px",
      }}
    >
      <Projects />
    </div>
  );
}


export default App;
