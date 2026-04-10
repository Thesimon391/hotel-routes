import React from 'react'
import Menu from '../Components/Menu'
import Contact from '../Components/Contact'
import Footer from '../Components/Footer'
import "./../assets/styles.css"
export default function ContactPage() {
  return (
    <>
    <Menu />
      <div className="banner-contact">
        <h1>Contac page</h1>
      </div>
    <Contact />
    <Footer />
    </>
  )
}
