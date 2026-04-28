import { useState } from 'react'
import './App.css'
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import {Routes, Route} from 'react-router-dom'
import NavbarLayout from './components/NavbarLayout'
import NoNavbarLayout from './components/NoNavbarLayout'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Homepage from './pages/user/Homepage'
import Admindashboard from './pages/admin/Admindashboard'
import Offercards from './components/Offercards'

function App() {

  return (
    <>
      

       {/* <Offercards /> */}
       <Routes>
        <Route path='/signup' element= {<NoNavbarLayout><SignUp /></NoNavbarLayout>} />
        <Route path='/signin' element= {<NoNavbarLayout><SignIn /></NoNavbarLayout>} />
        <Route path='/' element= {<NavbarLayout> <Homepage /> </NavbarLayout>} />
        <Route path='/admin' element={<Admindashboard />} />
       </Routes>

       <ToastContainer />
    </>
  )
}

export default App
