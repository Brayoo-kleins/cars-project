import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import { useLocation } from 'react-router-dom'
import axios from 'axios';
const Mpesapayment = () => {

// declaring state variables
const {product} = useLocation().state || {};
const[phone,setPhone] = useState("")
const[messages,setMessages] = useState("")
const[error,setError] = useState("")



// image url
  const img_url = "https://brianoryx.alwaysdata.net/static/images/"



// function for mpesa payment
const handleSubmit =async(e)=>{
  e.preventDefault()
  setMessages("Please wait as we proccess the transaction")

  try {
    // retrieving user and product details for submission
    const formData = new FormData ()
    formData.append("phone",phone)
    formData.append("amount",product.product_cost)

    // adding base url to mpesa payment request
    const response = await axios.post("https://modcom2026.alwaysdata.net/api/mpesa_payment",formData)
    setMessages(response.data.messages)
  } catch (error) {
    setError(error.messages)
  }


}

                                                                                               




  return (
    <div className='row justify-content-center mt-2' >
      <h3>LIPA NA MPESA</h3>
{/* binding */}
{messages}
{error}

      {/* makepayment body */}
      <div className='col-md-6 card shadow m-2 p-2 card-margin m4-4'>
        <img src={img_url + product.product_photo} alt={product.product_photo} height="200"/>
        <p>Product name: {product.product_name}</p>
        <p className='text-warning'>Product cost: {product.product_cost}</p>

        {/* mpesa payment form */}
        <form action="" onSubmit={handleSubmit}>
          <label>Phone Number</label>
          <input 
          type="tel"
          placeholder='Enter phone number' 
          className='form-control' 
          onChange={(e)=>setPhone(e.target.value)}/>


          <button className='btn btn-dark'>Make payment</button>

        </form>
      </div>
    </div>
  )
}

export default Mpesapayment