import logo from '@/assets/urugano realty logo 1.png'
import { NavLink, useLocation, Link } from 'react-router-dom'
import { Menu, CircleUserRound  } from 'lucide-react'
import Container from './Container'

const Header = () => {
    const {pathname} = useLocation()
    const isHome = pathname === '/'

  return (
    <div className={`${isHome && 'bg-black'} pb-6`}>
        <Container className={`flex justify-between items-center py-4 ${isHome && 'text-white'}`}>
            <Link to='/'><img src={logo} alt="" className='h-8'/></Link>
            <div className='flex gap-12'>
                <NavLink to='properties'>
                    Places to stay
                </NavLink>
                <NavLink to='roommates'>
                    Find a Roommate
                </NavLink>
                <NavLink to='experiences'>
                    Online Experiences
                </NavLink>
            </div>
            <div className='flex gap-12 items-center'>
                <NavLink to='experiences'>
                    Become a Landlord
                </NavLink>
                <div className={`flex gap-2 p-2 rounded-full ${isHome? 'bg-gray-700': 'bg-gray-200'}`}>
                    <Menu/>
                    <CircleUserRound/>
                </div>
            </div>
        </Container>
    </div>
  )
}

export default Header