import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './Index/Homepage';
import Portfolio from './Index/Portfolio';
import About from './Index/About';
import Contact from './Index/Contact';
import Mainlayout from './Layout/Mainlayout';

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Mainlayout/>}>
          <Route index element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />}/>
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </>
  )
}

export default App;
