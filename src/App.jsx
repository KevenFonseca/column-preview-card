import Card from './components/Card'

function App() {
  const cards = [
    {title: 'Sedan', content: 'Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.'}, 
    {title: 'SUVs', content: 'Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.'},
    {title: 'Luxury', content: 'Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.'}
  ]

  return (
    <>
      <div className='w-full h-screen flex justify-center items-center flex-wrap'>
        <Card />
      </div>

      <footer className='text-center'>
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. 
        Coded by <a href="#">Keven</a>.
      </footer>
    </>
  )
}

export default App
