
import { useState } from 'react';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {

  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);



  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  }

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark')
      document.body.style.backgroundColor = '#2c2c2c'
      showAlert("Dark mode is activated", "success")
      document.title = 'TextUtils - Dark Mode';
      setInterval(() => {
        document.title = 'TextUtils is Amazing';
      }, 2000);
      setInterval(() => {
        document.title = 'TextUtils now';
      }, 1500);
    } else {
      setMode('light')
      document.body.style.backgroundColor = '#fff0f0'
      showAlert("Light mode is activated", "success")
      document.title = 'TextUtils - Light Mode'

    }


  }

  return (
    <>
      <Router>
        <Navbar mode={mode} title={'TextUtils'} toggleMode={toggleMode} />
        <Alert alert={alert} />
        <div className="container my-6">
          <Routes>
            <Route exact path="/about" element={<About />} />
            <Route
              exact
              path="/"
              element={<TextForm showAlert={showAlert} mode={mode} heading="Enter the text to analyze below:" />}
            />
          </Routes>

    {/* ye router men daal dia h */}
          {/* <About /> */}

        </div>

      </Router>


    </>
  );
}

export default App;
