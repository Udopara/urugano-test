import image from '../../assets/MainHero.jpg'


const Card = ({className} :{className?: string}) => {
  return (
    <div className=' rounded-md h-[400px] w-[300px]'>
        <img src={image} alt="" className='h-3/5 rounded-t-lg'/>
        <div className={`p-4 h-2/5 rounded-b-lg ${className}`}>
            <p className='text-xl font-bold'>150,000 Frm/Month</p>
            <p className='font-semibold'>Kigali - Kimironko</p>
            <p className='text-sm'>15 mins from ALU Campus</p>
        </div>
    </div>
  )
}

export default Card