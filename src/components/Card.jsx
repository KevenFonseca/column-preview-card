const Card = () => {
    return ( 
    
        <div className="max-w-xs bg-[hsl(31,77%,52%)] text-base p-12 flex flex-col gap-16 items-start">

          <div className="flex flex-col gap-6">
            <img className='w-16' src='/icon-sedans.svg' alt="Sedan Icon" />
            <h2 className='font-big font-bold text-[hsl(0,0%,95%)] text-4xl uppercase'>Sedans</h2>
            <p className='font-lexand font-normal text-[hsla(0,0%,100%,0.75)] text-balance'>Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.</p>
          </div>
          
          <button className='bg-[hsl(0,0%,95%)] text-[hsl(31,77%,52%)] px-8 py-3 rounded-3xl'>Learn More</button>
        </div> 
    )
}
 
export default Card