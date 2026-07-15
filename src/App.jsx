
import Contacts from "./assets/componenets/Contacts";
import Home from "./assets/componenets/Home";
import Navbar from "./assets/componenets/Navbar";
import Projects from "./assets/componenets/project/Projects";

import Skills from "./assets/componenets/Skills";
import Works from "./assets/componenets/Works";
import photo from "./assets/images/photo.PNG";
import { BrowserRouter as Router , Routes , Route } from "react-router-dom";


export default function App() {
  return (
      <Router>
       <Navbar/>
       <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/skills" element={<Skills/>} />
        <Route path="/works" element={<Works/>} />
        <Route path="/contacts" element={<Contacts/>} />
       </Routes>
      
      
    
      </Router>
   
  )
}