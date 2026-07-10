const Card = ({ card }) => {
    const { title, imgUrl, content, color } = card

    return ( 
    
        <article style={{ '--card-color': color }} className="max-w-xs bg-(--card-color) text-base p-12 flex flex-col gap-16 items-start">

          <div className="flex flex-col gap-6">
            <img className='w-16' src={ imgUrl } alt={ `${title} icon` } />
            <h2 className='font-big font-bold text-[hsl(0,0%,95%)] text-4xl uppercase'>{ title }</h2>
            <p className='font-lexand font-normal text-[hsla(0,0%,100%,0.75)] text-balance'>{ content }</p>
          </div>
          
          <button type="button" className='bg-[hsl(0,0%,95%)] text-(--card-color) px-8 py-3 rounded-3xl border-2 transition delay-150 duration-300 hover:bg-(--card-color) hover:border-[hsl(0,0%,95%)] hover:text-[hsl(0,0%,95%)] cursor-pointer'>Learn More</button>
        </article> 
    )
}
 
export default Card