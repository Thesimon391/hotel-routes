import React from 'react'
import Menu from '../Components/Menu'
import Rooms from '../Components/Rooms'
import Footer from '../Components/Footer'
import "./../assets/styles.css";

export default function RoomsPage() {
  return (
    <>
    <Menu /> 
      <div className="banner-Rooms">
        <h1>rooms page</h1>
    </div>
    <Rooms /> 
    <Footer /> 
    </>
  )
}
