import React from "react";
import { BrowserRouter } from "react-router-dom";
import './App.css';
import LoginForm from './LoginForm';



function App() {
  return (
    <div className="App">
        <div className="main-container">
            <BrowserRouter>
                <LoginForm/>
            </BrowserRouter>
        </div>
    </div>
  );
}

export default App;

