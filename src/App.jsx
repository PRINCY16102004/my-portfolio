
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Contact from './Components/Contact'
import Experience from './Components/Experience'
import Projects from './Components/Projects'
import Call from './Pages/Call'




function App() {
  return (
    <>
     
      <Header />
      <Contact/>
      <Experience/>
      <Projects/>
      <Call/>
     

      <Routes>
        <Route path="/header" element ={<Header/>}/>
        <Route path="/contact" element={<Contact />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/call" element={<Call />} />
        

      </Routes>
   
    
     
    </>
  )
}

export default App
