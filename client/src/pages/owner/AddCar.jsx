import React, { useState } from "react";
import Title from "../../components/owner/Title";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddCar = () => {

  const {axios, currency} = useAppContext();
  const [image, setImage] = useState(null);
  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: 0,
    pricePerDay: 0,
    category: "",
    transmission: "",
    fuel_type: "",
    seating_capacity: 0,
    location: "",
    description: "",
  });

  const [isLoading,setIsLoading] = useState();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if(isLoading) return null

    setIsLoading(true);
    try {
      const formdata = new FormData();
      formdata.append('image', image);
      formdata.append('carData',JSON.stringify(car))

      const {data} = await axios.post('/api/owner/add-car', formdata)

      if(data.success){
        toast.success(data.message)
        setImage(null)
        setCar({
        brand: "",
        model: "",
        year: 0,
        pricePerDay: 0,
        category: "",
        transmission: "",
        fuel_type: "",
        seating_capacity: 0,
        location: "",
        description: "",
        })
      } else {
        toast.error(data.message)
      }
    } catch (e) {
      toast.error(e.message)
    } finally {
      setIsLoading(false);
    }

  };

  return (
    <div className="px-4 py-10 md:px-10 flex-1 ">
      <Title
        title="Add New Car"
        subtitle="Fill in detials of a new car for booking, including pricing, avilability and car specifications."
      />

      <form
        className="felx flex-col max-w-xl text-sm text-gray-500 mt-6 gap-5"
        onSubmit={onSubmitHandler}
      >
        {/* Car Image */}
        <div className="flex gap-2 items-center w-full ">
          <label htmlFor="image-upload" className="">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_icon}
              alt="upload-image"
              className="h-14 rounded cursor-pointer "
            />
            <input
              type="file"
              className=""
              id="image-upload"
              accept="image/*"
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>
          <p className="text-sm text-gray-500">Upload a picture of your car</p>
        </div>

        {/* Car Brand & Model */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div className="flex flex-col w-full ">
            <label>Brand</label>
            <input
              type="text"
              className="rounded-md border border-borderColor mt-1 outline-none px-3 py-2"
              placeholder="eg. BMW, Mercedes,Audi...."
              required
              value={car.brand}
              onChange={(e) => setCar({ ...car, brand: e.target.value })}
            />
          </div>

          <div className="flex flex-col w-full">
            <label>Model</label>
            <input
              type="text"
              className="rounded-md border border-borderColor mt-1 outline-none px-3 py-2"
              placeholder="eg. X5, E-Class,M4..."
              required
              value={car.model}
              onChange={(e) => setCar({ ...car, model: e.target.value })}
            />
          </div>
        </div>

        {/* Car Year Daily-Price Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-4 ">
          <div className="flex flex-col w-full">
            <label>Year</label>
            <input
              type="number"
              className="rounded-md border border-borderColor mt-1 outline-none px-3 py-2"
              placeholder="2025"
              required
              value={car.year}
              onChange={(e) => setCar({ ...car, year: e.target.value })}
            />
          </div>
          <div className="flex flex-col w-full">
            <label>Daily Price {currency}</label>
            <input
              type="number"
              className="rounded-md border border-borderColor mt-1 outline-none px-3 py-2"
              placeholder="2025"
              required
              value={car.pricePerDay}
              onChange={(e) => setCar({ ...car, pricePerDay: e.target.value })}
            />
          </div>
          <div className="flex flex-col w-full">
            <label>Category</label>
            <select
              value={car.category}
              onChange={(e) => setCar({ ...car, category: e.target.value })}
              className="rounded-md border border-borderColor mt-1 outline-none px-3 py-2"
            >
              <option value="">Select a Category</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Van">Van</option>
            </select>
          </div>
        </div>

        {/* Car Transmission Fuel-Type Seating Capacity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-4">
          <div className="flex flex-col w-full">
            <label>Transmission</label>
            <select
              value={car.transmission}
              onChange={(e) => setCar({ ...car, transmission: e.target.value })}
              className="rounded-md border border-borderColor mt-1 outline-none px-3 py-2"
            >
              <option value="">Select a Category</option>
              <option value="Automatic">Automatic</option>
              <option value="Semi-Automatic">Semi-Automatic</option>
              <option value="Manual">Manual</option>
            </select>
          </div>

          <div className="flex flex-col w-full">
            <label>Fuel-Type</label>
            <select
              value={car.fuel_type}
              onChange={(e) => setCar({ ...car, fuel_type: e.target.value })}
              className="rounded-md border border-borderColor mt-1 outline-none px-3 py-2"
            >
              <option value="">Select a Category</option>
              <option value="Gas">Gas</option>
              <option value="Disel">Disel</option>
              <option value="Petrol">Petrol</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className="flex flex-col w-full">
            <label>Seating Capacity</label>
            <input
              type="number"
              className="rounded-md border border-borderColor mt-1 outline-none px-3 py-2"
              placeholder="4"
              required
              value={car.seating_capacity}
              onChange={(e) =>
                setCar({ ...car, seating_capacity: e.target.value })
              }
            />
          </div>
        </div>

        {/* Car Location */}
        <div className="flex flex-col w-full mt-4">
          <label>Location</label>
          <select
            value={car.location}
            onChange={(e) => setCar({ ...car, location: e.target.value })}
            className="rounded-md border border-borderColor mt-1 outline-none px-3 py-2"
          >
            <option value="">Select a Category</option>
            <option value="New York">New York</option>
            <option value="Los Angales">Los Angales</option>  
            <option value="Chicago">Chicago</option>
            <option value="Huston">Huston</option>
          </select>
        </div>

        {/* Car Description */}
        <div className="flex flex-col w-full mt-4">
          <label>Discription</label>
          <textarea
            rows={5}
            className="rounded-md border border-borderColor mt-1 outline-none px-3 py-2"
            placeholder="Discibe your car here, its condition and notable details."
            value={car.description}
            onChange={(e) => setCar({ ...car, description: e.target.value })}
          ></textarea>
        </div>

        <button className="bg-primary text-white rounded-full py-2.5 px-4 flex items-center cursor-pointer mt-4 w-max gap-2 font-medium ">
          <img src={assets.tick_icon} alt="tick-icon" />
          {isLoading ? 'Listing...' : 'List Your Car'}
        </button>
      </form>
    </div>
  );
};

export default AddCar;
