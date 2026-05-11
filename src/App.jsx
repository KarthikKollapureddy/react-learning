import {useState} from 'react'
import './App.css'
import Button from "./compoents/Button/Button.jsx";
import TextInput from "./compoents/Input/TextInput.jsx";
import Parent from './compoents/pureComopnent/Parent.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="App p-4">
      {/* <TextInput>Name</TextInput> */}
      <Parent />
    </div>
      {/* <Button>Name</Button> */}
    </>
  )
}

export default App
