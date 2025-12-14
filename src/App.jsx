import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Helloworldcomponent from './component/Helloworldcomponent'
import Lightdarkmode from './component/Lightdarkmode'
import Nav from './component/Nav';
import BulbSwitch from './component/Bulbswitch';

function App() {
  const [mode, setMode] = useState('white');

  const [mystyle,setMystyle]=useState({color:"black",backgroundColor:"white",border:"1px solid"})
    const [btntext,setBtntext]=useState("Enable Light Mode")

    const toggleStyle = () => {
        if(mystyle.color === "black"){
            setMystyle({ backgroundColor:"#042741", color:"white", border:"1px solid" })
            setBtntext("Enable Dark Mode")
            setMode("#042741")
            document.body.style.backgroundColor = '#042741'
        }
        else{
             setMystyle({ backgroundColor:"white", color:"black", border:"1px solid" })
             setBtntext("Enable Light Mode")
             setMode("white")
             document.body.style.backgroundColor = 'white'
        }
    }

  return (
    <>
      {/* <Helloworldcomponent title="Rameshwari"/> */}
      <Nav mode={mode} toggleStyle={toggleStyle}/>
      <Lightdarkmode mystyle={mystyle} toggleStyle={toggleStyle} btntext={btntext}/>
      {/* <BulbSwitch/> */}
    </>
  )
}

export default App
