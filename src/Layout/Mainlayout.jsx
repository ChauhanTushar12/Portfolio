import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Index/Navbar';
import Footer from '../Index/Footer';

const Mainlayout = () => {
  return (
    <div>
      <Navbar/>
      <div className='m-4'>
        <Outlet/>
      </div>
      <Footer/>
    </div>
  )
}

export default Mainlayout;
