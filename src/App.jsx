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
      <div className='w-full h-screen flex justify-center items-center'>
        <div className="max-w-xs bg-[hsl(31,77%,52%)] text-base p-12 rounded-lg flex flex-col gap-16 items-start">

          <div className="flex flex-col gap-6">
            <img className='w-16' src={ sedan } alt="Sedan Icon" />
            <h2 className='font-big font-bold text-[hsl(0,0%,95%)] text-4xl uppercase'>Sedans</h2>
            <p className='font-lexand font-normal text-[hsla(0,0%,100%,0.75)] text-balance'>Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.</p>
          </div>
          
          <button className='bg-[hsl(0,0%,95%)] text-[hsl(31,77%,52%)] px-8 py-3 rounded-3xl'>Learn More</button>
        </div>
      </div>

      <footer className='text-center'>
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. 
        Coded by <a href="#">Keven</a>.
      </footer>
    </>
  )
}

export default App
