const Card = ({ card }) => {
    return ( 
    
        <div style={{ '--card-color': card.color }} className="max-w-xs bg-(--card-color) text-base p-12 flex flex-col gap-16 items-start">

          <div className="flex flex-col gap-6">
            <img className='w-16' src={ card.imgUrl } alt="Sedan Icon" />
            <h2 className='font-big font-bold text-[hsl(0,0%,95%)] text-4xl uppercase'>{ card.title }</h2>
            <p className='font-lexand font-normal text-[hsla(0,0%,100%,0.75)] text-balance'>{ card.content }</p>
          </div>
          
          <button style={{ '--card-color': card.color }} className='bg-[hsl(0,0%,95%)] text-(--card-color) px-8 py-3 rounded-3xl border-2 transition delay-150 duration-300 hover:bg-(--card-color) hover:border-[hsl(0,0%,95%)] hover:text-[hsl(0,0%,95%)] cursor-pointer'>Learn More</button>
        </div> 
    )
}
 
export default Card