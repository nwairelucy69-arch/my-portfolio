import Navbar from './Component/Navbar'
import { Routes,Route,} from 'react-router-dom'
import Home from '../src/Routes/Home'
import About from './Routes/About'
import Services from './Routes/Services'
import Login  from './Routes/Login'




function App() {

  

  return (
    <>
      <Navbar />
    
      <Routes>
        <Route path='/' element={ <Home/> } />
        <Route path='/about' element={ <About/> } />
        <Route path='/services' element={ <Services/> } />
        <Route path='/login' element={ <Login/> } />

      </Routes>
    </>
  )
}

export default App
