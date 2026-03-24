import React from 'react'

const Footer = () => {
  return (
    <div>
        <section className='row bg-info'>
            <div className='col-md-4'>
                <h2>who we are</h2>
                <p>We are a dedicated vehicle marketplace connecting buyers and sellers across Kenya. Driven by Passion, Powered by Trust, our mission is to make buying, selling, and discovering vehicles simple, safe, and fast — whether it’s cars, trucks, motorcycles, or bicycles. With verified listings and a user-friendly platform, we help you find the perfect ride or reach buyers quickly</p>
            </div>

            <div className='col-md-4'>
            <h2>Our mission</h2>
            <p>To provide a trusted, fast, and easy-to-use platform for buying, selling, and discovering vehicles — from cars and trucks to motorcycles and bicycles — helping everyone find the perfect ride or reach buyers efficiently.</p>
            </div>

            <div className='col-md-4'>
                <h2>our Vision</h2>
                <p>To be the most reliable and preferred vehicle marketplace in Kenya, connecting people with vehicles they love while fostering trust, transparency, and convenience in every transaction.</p>
            </div>

            
        </section>
        <footer class="text-light bg-dark p-2 text-center">
          <marquee><h5>Developed by CodeEmpire Kleins. &copy; 2026. all rights reserved</h5></marquee> 
         </footer>

    </div>

  )
}

export default Footer