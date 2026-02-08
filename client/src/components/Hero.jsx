import { useState } from "react";
import { assets, cityList } from "../assets/assets.js";
import { useAppContext } from "../context/AppContext.jsx";
import {motion} from 'motion/react'

const Hero = () => {
  const [PickupLocation, setPickupLocation] = useState("");

  const {pickupDate,setPickupDate,returnDate,setReturnDate,navigate} = useAppContext();

  const handleSearch = async (e) => {
    e.preventDefault();
    navigate('/cars?pickupLocation=' + PickupLocation + '&pickUpDate=' + pickupDate + '&returnDate=' + returnDate)
  }

  return (
      <motion.div 
      initial={{opacity:0}}
      animate={{opacity:1}}
      transition={{duration:0.8}}
      className="h-screen flex flex-col items-center justify-center gap-14 bg-light text-center">
        <motion.h1
          initial={{y:50,opacity:0}}
          animate={{y:0,opacity:1}}
          transition={{duration:0.8,delay:0.2}}
         className="text-4xl md:text-5xl font-semibold">
          Luxury Cars On Rent
        </motion.h1>

        <motion.form
        initial={{scale: 0.95,y:50,opacity:0}}
        animate={{scale: 1,y:0,opacity:1}}
        transition={{duration:0.6,delay:0.4}}
         onSubmit={handleSearch} className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg md:rounded-full w-full max-w-80 md:max-w-200 bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)] ">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-10 min-md:ml-8">
            <div className="flex flex-col gap-2 items-start ">
              <select
                value={PickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className=" border-b-borderColor"
              >
                <option value="">Pickup Location</option>
                {cityList.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <p className="px-1 text-sm text-gray-500">
                {PickupLocation ? PickupLocation : "Please Select Location"}
              </p>
            </div>

            <div className="flex flex-col gap-2 items-start ">
              <label htmlFor="pickup-date">Pick-Up Date</label>
              <input
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                type="date"
                id="pickup-date"
                min={new Date().toISOString().split("T")[0]}
                className="text-sm text-gray-500"
              />
            </div>
            <div className="flex flex-col gap-2 items-start ">
              <label htmlFor="return-date">Return Date</label>
              <input
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                type="date"
                id="return-date"
                className="text-sm text-gray-500"
              />
            </div>
          </div>
          <motion.button 
          whileHover={{scale:1.05}}
          whileTap={{scale:0.95}}
          className="flex items-center justify-center gap-2 px-9 py-3 max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer ">
            <img src={assets.search_icon} alt="Search" />
            Search
          </motion.button>
        </motion.form>

        <motion.img
        initial={{y:100,opacity:0}}
        animate={{y:0,opacity:1}}
        transition={{duration:0.8,delay:0.6}}
         src={assets.main_car} alt="Car" className="max-h-74" />
      </motion.div>
  );
};

export default Hero;
