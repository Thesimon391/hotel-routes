import React from 'react'
import Menu from '../Components/Menu'
import Footer from '../Components/Footer'
import "./../assets/styles.css"; 

export default function NotfoundPage() {
  return (
    <>
    <Menu />
      <div className="banner-NotFoundPage">
        <h1 style={{fontSize: "80px", textAlign:"center"}}>not found page</h1>
      </div>
    <Footer />
    </>
  )
}
