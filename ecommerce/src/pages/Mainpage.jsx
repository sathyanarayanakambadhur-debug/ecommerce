import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import Ladiesbanner from '../components/Ladiesbanner'
import Collectionsladies from '../components/Collectionsladies'
import Footer from '../components/Footer'
import { useState } from 'react'
import { Mens } from '../data'

const Mainpage = () => {
  const [gentsFashion , setGentsFashion] = useState(Mens)
  
  return (
    <div>
        <Navbar/>
        <Banner/>
        <Collections mens ={ gentsFashion } />
        <Ladiesbanner/>
        <Collectionsladies/>
        <Footer/>

       
        
    </div>
  )
}

export default Mainpage