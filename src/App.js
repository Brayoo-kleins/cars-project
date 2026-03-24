import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
import Home from './components/Home';

import Signin from './components/Signin';
import Signup from './components/Signup';
import Mpesapayment from './components/Mpesapayment';
import Getproduct from './components/Getproducts';
import Addproduct from './components/Addproduct';
import Navbar from './components/Navbar';
import Purchasenow from './components/Getproducts';

function App() {              
  return (
    <Router>
      <div className="App">
        <div className='App-header'>
          <h1 className='text-warning'>List your car, get buyers, and drive away in your dream car</h1>
        </div>

        {/* {links} */}
      {/* <nav className='m-2'>
        <Link to="/Home" className='btn btn-outline-info ms-2'>Home</Link>
        <Link to="/Aboutus" className='btn btn-outline-info ms-2'>About us</Link>
        <Link to="/signin" className='btn btn-outline-info ms-2'>Signin</Link>
        <Link to="/signup" className='btn btn-outline-info ms-2'>signup</Link>
       
        
       
       
        <Link to="/" className='btn btn-outline-info ms-2'>Getproduct</Link>
        <Link to="/addproduct" className='btn btn-outline-info ms-2'>Addproduct</Link>

      </nav> */}

      <Navbar/>
      <Routes>
      
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/products' element={<Purchasenow/>}/>
        <Route path='/' element={<Home/>}/>
        <Route path='/addproduct' element={<Addproduct/>}/>
      </Routes>  
      </div>
    </Router>
  );
}

export default App;
