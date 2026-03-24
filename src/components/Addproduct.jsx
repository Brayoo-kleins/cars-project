import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';



const Addproduct = () => {
  // declaring variables
  const[product_name,setProductName] = useState('');
  const[Product_description,setProductDescription] = useState('');
  const[product_cost,setProductCost] = useState('');
  const[product_photo,setProductPhoto] = useState('');

  // status messages
  const[loading,setLoading] = useState("")
  const[error,setError] = useState("")
  const[success,setSuccess] = useState("")

  // function to add product
  const handleSubmit =  async (e)=>{
    e.preventDefault();
    setLoading("Please wait...")

    try {
      // retrieve product details
      const formData = new FormData();
      formData.append("product_name",product_name)
      formData.append("product_description",Product_description)
      formData.append("product_cost",product_cost)
      formData.append("product_photo",product_photo)

      // posting data to base url(api)
      const response = await axios.post("https://brianoryx.alwaysdata.net/api/add_product",formData)

      setLoading("")
      setSuccess(response.data.success)
    } catch (error) {
      setError(error.message)
    }
    
  }
  return (
    <div className='row justify-content-center'>
       <nav>
          <Link to="/" className='btn btn-dark'>Get all products</Link>
        </nav>
        {error}
        {success}
        {loading}
      <div className='col-md-6 card shadow m-2 p-4'>
       
      {/* form */}
      <form onSubmit={handleSubmit}>
        <input
         type="text"
         placeholder='Product_name' 
         className='form-control'
         value={product_name}
         onChange={(e)=>setProductName(e.target.value)}
         required/><br/>
         
        <input 
        type="text" 
        placeholder='Product_description'
        className='form-control'
        value={Product_description}
        onChange={(e)=>setProductDescription(e.target.value)}
        required/><br/>
         
        <input 
        type="number"
        placeholder='product_cost' 
        className='form-control'
        product_cost
        onChange={(e)=>setProductCost(e.target.value)}
        required/><br/>
        
        <input 
        type="file" 
        className='form-control'
        accept="image/*"
        onChange={(e)=>setProductPhoto(e.target.files[0])}
        /><br/>
        
        <input 
        type="submit" 
        value="Addproduct"
        className='btn btn-primary form-control' />

      </form >
      <marquee behavior="right" direction="">Want to sell something, add it now</marquee>
      </div>
    </div>
  )
}



export default Addproduct