import React, { useEffect, useState } from 'react';
import Navbar from '../common/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../common/Footer';

const MainLayout = () => {
  const [darkMode, setDarkMode] = useState(false);

 
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.classList.add('dark');
    }
  }, []);


  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <>
   
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;
