
import { useState } from 'react';
import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';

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
  if (mode === 'light'){
    setMode('dark')
     showAlert("Dark mode is activated", "success")
  } else {
    setMode('light')
     showAlert("Light mode is activated", "success")
  }

 
}

  return (
    <>

      <Navbar mode={mode} title={'TextUtils'} toggleMode={toggleMode} />
      <Alert alert= {alert}/>
      <div className="container my-6">
        <TextForm showAlert= {showAlert} mode={mode} heading="Enter the text to analyze below:" />
        {/* <About /> */}

      </div>




    </>
  );
}

export default App;
