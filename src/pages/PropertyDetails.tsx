import Container from '@/components/common/Container'
import { Star, Share, Heart, GalleryThumbnailsIcon, Flag, Home, Microwave, Calendar } from 'lucide-react'
import Image from '@/assets/hero.png'
import Avatar from '@/assets/Avatar.png'
import { Button } from '@/components/ui/button'

const PropertyDetails = () => {


  return (
    <>
        <div>
            <Container>
                <h1 className='text-3xl font-bold mb-4'>KG 312 ST 3</h1>
                <div className='flex justify-between'>
                    <div className='flex gap-2'>
                        <div className="flex gap-2">
                            <Star/>
                            4.3
                        </div>
                        |
                        <div>Based on 7 reviews</div>
                    </div>

                    <div className="flex gap-2">
                        <div className="flex gap-2">
                            <Share/>
                            Share
                        </div>
                        <div className="flex gap-2">
                            <Heart/>
                            Save
                        </div>
                    </div>
                </div>

                <div className='relative grid grid-cols-2 gap-2 items-center mt-6'>
                    <div><img src={Image} alt="" className='rounded-l-2xl transition-transform duration-300 ease-in-out hover:scale-105'/></div>
                    <div className='grid grid-cols-2 gap-2'>
                        <div className='grid grid-cols-1 gap-2'>
                            <img src={Image} alt="" className='hover:scale-105 transition-transform duration-300 ease-in-out'/>
                            <img src={Image} alt="" className='hover:scale-105 transition-transform duration-300 ease-in-out'/>
                        </div>
                        <div className='grid grid-cols-1 gap-2'>
                            <img src={Image} alt="" className='rounded-tr-2xl transition-transform duration-300 ease-in-out hover:scale-105'/>
                            <img src={Image} alt="" className='rounded-br-2xl transition-transform duration-300 ease-in-out hover:scale-105'/>
                        </div>
                    </div>
                    <div className='absolute bottom-12 right-12 z-50 flex gap-2 items-center text-sm bg-white p-2 rounded-full font-bold'>
                        <GalleryThumbnailsIcon className='h-4'/>
                        View gallery
                    </div>
                </div>

                <div className='flex justify-between gap-12 mt-12'>
                    <div className='flex-1'>
                        <div className='flex justify-between items-center'>
                            <div className='space-y-2'>
                                <h1 className='text-2xl font-medium'>Kigali - Kimironko - Zindiro</h1>
                                <div className='text-lg flex gap-8'>
                                    <p>3 Bedrooms</p>
                                    .
                                    <p>2 Baths</p>
                                    .
                                    <p>Kitchen</p>
                                    .
                                    <p>Living & Dining Room</p>
                                </div>
                            </div>
                            <img src={Avatar} alt="" className='w-12 rounded-full' />
                        </div>

                        <div className='space-y-4 mt-6'>
                            <div className='flex gap-2 items-center'>
                                <Home/>
                                <div>
                                    <h1 className='font-semibold'>Entire home</h1>
                                    <p className='text-sm text-gray-500'>You’ll have the House to yourself</p>
                                </div>
                            </div>
                            <div className='flex gap-2 items-center'>
                                <Home/>
                                <div>
                                    <h1 className='font-semibold'>Enhanced Clean</h1>
                                    <p className='text-sm text-gray-500'>This Host committed to Airbnb’s 5-step enhanced cleaning process. Show more</p>
                                </div>
                            </div>
                            <div className='flex gap-2 items-center'>
                                <Microwave/>
                                <div>
                                    <h1 className='font-semibold'>Fridge & Microwave</h1>
                                    <p className='text-sm text-gray-500'>Check yourself in with the keypad.</p>
                                </div>
                            </div>
                            <div className='flex gap-2 items-center'>
                                <Calendar/>
                                <div>
                                    <h1 className='font-semibold'>Free cancellation before Feb 14</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='rounded-2xl shadow p-4'>
                            <div className='flex justify-between items-center gap-6'>
                                <h1 className='font-bold'>135,000 Frw/Month</h1>
                                <div className='flex gap-2 items-center'>
                                    4.3
                                    <p>7 reviews</p>
                                </div>
                            </div>
                            <Button className='w-full mt-4'>Contact Landlord</Button>
                            <p className='text-sm my-2 text-gray-500 text-center'>You won't be charged yet</p>
                            <div className='space-y-2'>
                                <div className='flex justify-between'>
                                    <p>Rent per month</p>
                                    <p>135,000 Frw</p>
                                </div>
                                <div className='flex justify-between'>
                                    <p>Tax</p>
                                    <p>0 Frw</p>
                                </div>
                                <div className='flex justify-between'>
                                    <p>Service Fee</p>
                                    <p>13,500 Frw</p>
                                </div>
                            </div>
                            <hr className='my-4'/>
                            <div className='flex justify-between'>
                                <p>Total</p>
                                <p>148,500 Frw</p>
                            </div>
                        </div>
                        <div className='flex gap-2 justify-center text-sm items-center mt-4 cursor-pointer text-gray-500'>
                            <Flag className='h-4'/>
                            Report this listing
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    </>
  )
}

export default PropertyDetails