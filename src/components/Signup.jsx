import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'

const Signup = () => {

// declaring state variables
const[username,setUsername] = useState("")
const[email,setEmail] = useState("")
const[phone,setPhone] = useState("")
const[password,setPassword] = useState("")

// status messages 
const[loading,setLoading] = useState("")
const[error,setError] = useState("")
const[success,setsuccess] = useState("")

// function to signup
const submitSignupDetails = async(e)=>{
  e.preventDefault()
  setLoading("Please wait...")

  try {
    const formData = new FormData();
    formData.append("username",username);
    formData.append("email",email);
    formData.append("phone",phone);
    formData.append("password",password)

    // adding base url 
     const response = await axios.post("https://brianoryx.alwaysdata.net/api/signup",formData);

     setsuccess(response.data.success)
     setLoading("")

    //  reset values
    setPhone("")
    setUsername("")
    setPassword("")
    setEmail("")
    
  } catch (error) {
    setError(error.message)
    
  }
}

  return (
  <div id= 'img'>

   
    <div className='row justify-content-center ' >
      <div className='col-md-6 card shadow m-2 p-4 bg-primary' >
        <h1 className='text-info'>Signup</h1>

        {/* Binding variables */}
        {loading}<br/>
        {error}<br/>
        {success}<br/>
        
        
        {/* {signup form} */}
        <form className='' onSubmit={submitSignupDetails}>
          <input type="text" placeholder='Enter user name' className='form-control' onChange={(e)=>setUsername(e.target.value)}/><br/>
          <input type="email" placeholder='Enter user email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br/>
          <input type="tel" placeholder='Enter your phone number ' className='form-control' onChange={(e)=>setPhone(e.target.value)}/><br/>
          <input type="password" placeholder='Enter your password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/><br/>
          <input type="checkbox" /> I agree to Autocom Terms and Conditions and Privacy Policy.
          <input type="submit" value="signup" className='btn btn-primary w-50' />

          <br/>
          {/* {incase someone has an account} */}
          <Link to= 'signin'>Already have an account? Signin</Link>
          
        </form>
      </div>
    </div>
   
  </div>
  )
}

export default Signup



