import Card from './components/Card'

function App() {
  const cards = [
    {
      title: 'Sedan', 
      imgUrl:'/icon-sedans.svg', 
      content: 
        'Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.', 
      color:'hsl(31,77%,52%)'
    }, 
    {
      title: 'SUVs', 
      imgUrl:'/icon-suvs.svg', 
      content:
        'Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.', 
      color: 'hsl(184,100%,22%)'
    },
    {
      title: 'Luxury', 
      imgUrl:'/icon-luxury.svg', 
      content: 
        'Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.', 
      color: 'hsl(179,100%,13%)'
    }
  ]

  return (
    <>
      <main className='min-h-screen flex justify-center items-center flex-wrap p-2'>
        <h1 className="sr-only">
          3-column preview card component
        </h1>

        {
          cards.map((card) => 
            <Card key={ card.title } card={ card } />)
        } 
            
      </main>

      <footer className='text-center ml-5'>
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. 
        Coded by <a className='underline' href="https://github.com/KevenFonseca/KevenFonseca">Keven - GitHub</a>.
      </footer>
    </>
  )
}

export default App
