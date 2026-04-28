import React from 'react'
import Navbar from '../components/Navbar'

const NavbarLayout = ({children}) => (
    <>
        <Navbar />
        <main>{children}</main>
    </>
)



export default NavbarLayout;
