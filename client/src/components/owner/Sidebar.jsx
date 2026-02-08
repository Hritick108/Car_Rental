import { useState } from 'react';
import { assets,  ownerMenuLinks } from '../../assets/assets'
import { NavLink, useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const Sidebar = () => {

  const {user,axios,fetchUser} = useAppContext();
  const [image,setImage] = useState('');
  const location = useLocation();
  
  const updateImage = async () => {
    try {
        const formData = new FormData();
        formData.append('image',image)

        const {data} = await axios.post('/api/owner/update-image',formData)

        if(data.success) {
          fetchUser();
          toast.success(data.message);
          setImage('')
        } else {
          toast.error(data.message)
        }
      } catch (e) {
        toast.error(e.message)
      }
  }
  
  return (
    <div className='relative min-h-screen pt-8 w-full max-w-13 md:max-w-60 md:flex flex-col items-center border-borderColor border-r' >
      
      <div className='group relative' >
        <label htmlFor="image">
          <img className='size-9 md:size-14 rounded-full mx-auto' src={image ? URL.createObjectURL(image) : user?.image || "https://img.freepik.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg?semt=ais_hybrid&w=740&q=80"} alt="admin profile" />
          
          <input type="file" className="" accept='image/*' id='image' hidden onChange={(e)=> setImage(e.target.files[0])} />

          <div className="absolute top-0 bottom-0 right-0 left-0 cursor-pointer rounded-full bg-black/10 items-center justify-center group-hover:flex ">
          <img src={assets.edit_icon} alt="edit-icon" />
          </div>
        </label>        
      </div>
      {image && (
        <button onClick={updateImage} className='absolute top-0 right-0 cursor-pointer p-2 gap-1 bg-primary/10 text-primary ' >Submit <img src={assets.check_icon} width={13} alt="submit_icon" /> </button>
      )}
      <p className="mt-2 text-base max-md:hidden">{user?.name}</p>

      <div className="w-full">
        {ownerMenuLinks.map((link,index)=>(
          <NavLink key={index} to={link.path} className= {`flex gap-2 items-center relative w-full py-3 pl-4 first:mt-6 ${link.path === location.pathname ? 'bg-primary/10 text-primary' : 'text-gray-600'} `} >
              <img src={link.path === location.pathname ? link.coloredIcon : link.icon} alt="car-icon" /> 
              <span className="max-md:hidden">{link.name}</span>
              <div className={`${link.path === location.pathname && 'bg-primary'} w-1.5 h-8 rounded-l right-0 absolute `} ></div>
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default Sidebar