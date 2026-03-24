import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import Footer from './Footer';

const Home = () => {
  return (
    <div>
        <div>
            <h1 className='text-primary'>Buy & Sell vehicles Easily</h1>
            <h3 className='text-info'>Find your dream car 🚗 — buy or sell in minutes!</h3>

            <section className='row'>
                <div className='col-md-3'>
                    <h4 class="text-danger">Lorries</h4>

                   
                <p className='text-'>
                Find reliable lorries for all your transport needs — from heavy-duty hauling to light deliveries. Buy, sell, or lease trusted trucks with ease.
                </p>

                <input type="button" class="btn btn-warning" value="apply now"></input>

                </div>

                <div className='col-md-3'>
                    <h4 class="text-danger">Cars</h4>
                <p className='text-'>
                Browse a wide range of cars — from sleek sedans to powerful SUVs. Buy, sell, or discover your perfect ride quickly and securely.
                </p>

                <input type="button" class="btn btn-warning" value="apply now"></input>

                </div>

                <div className='col-md-3'>
                    <h4 class="text-danger">trucks</h4>
                <p className='text-'>
                    Reliable trucks built for every job — from heavy-duty hauling to daily deliveries. Buy or sell with confidence and power your business forward.
               </p>

                <input type="button" class="btn btn-warning" value="apply now"></input>

                </div>

                <div className='col-md-3'>
                    <h4 class="text-danger">bicycles to bodaboda</h4>
                <p className='text-'>
                    Find affordable and reliable two-wheelers — from bicycles to boda-bodas. Easy to buy, sell, or ride around town.
               </p>

               
                <input type="button" class="btn btn-warning" value="apply now"></input>

                </div>

                <br/><br/> <br/>
                <h3 className='text-danger'>About us</h3>
                <p className='text-dark'>Driven by Passion, Powered by Trust — we are committed to connecting buyers and sellers of vehicles across Kenya. From cars and trucks to motorcycles and bicycles, our platform makes it easy, safe, and fast to find your perfect ride or sell your vehicle. With verified listings, secure transactions, and a user-friendly experience, we help you drive your dreams forward.</p>
            </section>


    <Footer/>
        </div>
    </div>


    
  )
}


export default Home