import React from 'react'

const Collections = (props) => {

  const {image1 , image2 ,image3 ,image4, image5,} = props.mens 
  
 
  return (
    <div>
        <h1>Mens Collections</h1>
      <div className='Menscollection'  >
        <div>
          <img src={image1} alt="" />
        </div>
        <div>
          <img src={image2} alt="" />
        </div>
        <div>
          <img src={image3} alt="" />
        </div>
        <div>
          <img src={image4} alt="" />
        </div>
        <div>
          <img src={image5} alt="" />
        </div>
          
          
      </div>
   </div>
    
  )
}

export default Collections