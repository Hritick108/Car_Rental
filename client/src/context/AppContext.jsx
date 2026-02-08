import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import toast from 'react-hot-toast'
import { useNavigate } from "react-router-dom";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

export const AppContext = createContext();

export const AppProvider = ({children}) => {

    const navigate = useNavigate();
    const currency = import.meta.env.VITE_CURRENCY;

    const[token,setToken] = useState(null);
    const[user,setUser] = useState(null);
    const[isOwner,setIsOwner] = useState(false);
    const[showLogin,setShowLogin] = useState(false);
    const[pickupDate,setPickupDate] = useState('');
    const[returnDate,setReturnDate] = useState('');

    const [cars,setCars] = useState([]);

    //Function to check if the user is logged in 
    const fetchUser = async () => {
    
    try {
            
        const {data} = await axios.get('/api/user/data');
        if (data.success) {
            setUser(data.user);
            setIsOwner(data.user.role === 'owner');
        } else {
            navigate('/');
        }
    } catch (e) {
        toast.error(`in FetchUser ${e.message}`);
    }
      }

      //function to fetch cars from the server 
      const fetchCars = async () => {
        
        try {
            const {data} = await axios.get('api/user/cars')
            data.success ? setCars(data.cars) : toast.error(data.message)
        } catch (e) {
            toast.error(`in FetchCars ${e.message}`);   
        }
      }

      //Function to logout the user
      const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        setIsOwner(false);
        axios.defaults.headers.common['Authorization'] = '';
        toast.success("User logout successfully");   
      }
      
      //useffect to recieve token from local storage 
      useEffect(()=> {
        const token = localStorage.getItem('token');
        setToken(token);
        fetchCars();
      },[])
    
      //function to fetch users data when token is availabel 
      useEffect(()=> {
        if(token) {
            axios.defaults.headers.common['Authorization'] = `${token}`
            fetchUser();
        }
      },[token])

      //function to chec
          
    const value = {
        navigate, currency, user, setUser , isOwner, setIsOwner, cars, setCars,
        pickupDate, setPickupDate, returnDate , setReturnDate, fetchCars, fetchUser, 
        logout, token, setToken, axios, showLogin, setShowLogin,
    }
    
    return(
        <AppContext.Provider value={value} >
            {children}
        </AppContext.Provider>
    )
    
}

export const useAppContext = () => {
    return useContext(AppContext);
}

