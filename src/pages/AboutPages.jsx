import React from 'react'
import Menu from '../Components/Menu'
import Footer from '../Components/Footer'
import About from '../Components/About'
import "./../assets/styles.css";

export default function AboutPages() {
  return (
    <>
    <Menu />

    <div className="banner-page">
      <h1>About page</h1>
    </div>
    <About />
    <Footer /> 
    </>
    
  )
}
