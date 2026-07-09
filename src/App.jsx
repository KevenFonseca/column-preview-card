import sedan from './assets/images/icon-sedans.svg'
import suv from './assets/images/icon-suvs.svg'
import luxury from './assets/images/icon-luxury.svg'

function App() {
  const cards = [
    {title: 'Sedan', content: 'Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.'}, 
    {title: 'SUVs', content: 'Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.'},
    {title: 'Luxury', content: 'Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.'}
  ]

  return (
    <>
      <div className="card bg-amber-100">

        <div className="car-content">
          <img src={ sedan } alt="Sedan Icon" />
          <h2>Sedans</h2>
          <p>Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.</p>
        </div>
        
        <button>Learn More</button>
      </div>

      <footer class="attribution">
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. 
        Coded by <a href="#">Keven</a>.
      </footer>
    </>
  )
}

export default App
