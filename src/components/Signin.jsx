import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {
  // declaring state variables
  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")

  // status messages
  const[loading,setLoading] = useState("")
  const[error,setError] = useState("")
  const[success,setSuccess] = useState("")

  // navigation
  const navigate = useNavigate()


  // function signin
  const handlesignin = async(e) =>{
    e.preventDefault()
    setLoading("Please wait...")

    try {
      // retrieving user details
      const formData = new FormData();
      formData.append("email",email)
      formData.append("password",password)

      // adding base url
      const response = await axios.post("https://brianoryx.alwaysdata.net/api/signin",formData)
     
      if(response.data.user){
        setSuccess(response.data.message)
        setLoading("")
        localStorage.setItem("user",JSON.stringify(response.data.user))
        navigate("/")
      }
      else{
        setError(response.data.message)
        setLoading("")
      }
      
    } catch (error) {
      setError(error.message)
      
    }
  }


  return (
    <div className='row justify-content-center' id='im'>
      <div className='col-md-6 card shadow m-2 p-2 bg-dark' >
        <h1>signin</h1>

        {/* binding variables */}

         
        {/* {email}<br/>
        {password}<br/> */}
        {loading}<br/>
        {error}<br/>
        {success}<br/>

  
        <form action="" onSubmit={handlesignin}>
          <input type="email" placeholder='Enter email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br/>
          <input type="password" placeholder='Enter Password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/><br />
          <input type="submit" className='btn btn-primary w-50' value="login"  /><br />

          <Link to="/signup" className='text-danger'><b>Dont have an account? Signup</b></Link>

        </form>
      </div>
    </div>
  )
}

export default Signin