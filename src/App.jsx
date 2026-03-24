import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './Styles.css'
import { Post } from './components/post'
import StudentCard from './StudentCard'
import { RegistrationForm } from './components/RegistrationForm'

function App() {
 // const [count, setCount] = useState(0)

  return (
    <>
     
      {/* <Post username="Jason" caption="I love cars" image="https://media.architecturaldigest.com/photos/6722a04a9a6e29e87e3ff006/16:9/w_2560%2Cc_limit/DK-02991.jpg" likes="150k" /> */}
      <RegistrationForm/>      

    </>
  )
}

export default App
