import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

const NavbarOwner = () => {

    const {user} = useAppContext();
    
  return (
    <div className='flex items-center justify-between  px-6 py-4  border-b border-borderColor md:px-10 relative transition-all text-gray-500 ' >
        <Link to='/'  >
            <img src={assets.logo} alt="user-logo"  />
        </Link>
        <p className='relative right-auto'>Welcome,{user?.name || 'Owner'}</p>
    </div>
  )
}

export default NavbarOwner