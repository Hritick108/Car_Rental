import Booking from "../models/Booking.js"
import Car from "../models/car.js";

//Check availability of a car helper funciton use by other 
const checkAvailability = async (car,pickUpDate,returnDate) => {
    const booking = await Booking.find({
        car,
        pickUpDate:{$lte: returnDate},
        returnDate:{$gte: pickUpDate},
    })
    return booking.length === 0;    
}

//Api to check availability of a car for a given Date & location 
export const checkAvailabilityOfCar = async (req,res)=> {
    try {
        const {location,pickUpDate,returnDate} = req.body;

        //fetch all available cars for a given location 
        const cars = await Car.find({location,isAvailable:true})
        console.log(cars);
        
        //check car availabilith for given date range using promise
        const availableCarPromise = cars.map(async (car)=>{
            const isAvailable = await checkAvailability(car,pickUpDate,returnDate);
            console.log(isAvailable);
            return {...car._doc,isAvailable: isAvailable}

        })
        
        let availableCars = await Promise.all(availableCarPromise);
        availableCars = availableCars.filter(car => car.isAvailable === true);

        res.json({success:true,availableCars})

    } catch (e) {
        console.log(e.message);
        res.json({success:false,message: e.message});  
    }
}

// Api to create a booking
export const createBooking = async (req,res) => {
    try {
        
        const {_id} = req.user;
        const {car,pickupDate,returnDate} = req.body;
    
        const isAvailable = await checkAvailability(car,pickupDate,returnDate)
        if(!isAvailable) return res.json({success:false,message:"Car is not available"})

        const cardata = await Car.findById(car);
        //Calculate price based on pickupdate and returndates
        const picked = new Date(pickupDate);
        const returned = new Date(returnDate);
        const noOfDays = Math.ceil((returned - picked)/ (1000 * 60 * 60 * 24));
        const price = noOfDays * cardata.pricePerDay;

        await Booking.create({car,owner: cardata.owner,user:_id,pickUpDate:picked,returnDate:returned,price})

        res.json({success:true,message:"Booking Created"})

    } catch (e) {
        console.log(e.message);
        res.json({success:false,message: e.message});  
    }
    
}

export const getUserBookings = async (req,res) => {
    try {
        
        const {_id} = req.user;
        const bookings = await Booking.find({user: _id}).populate("car").sort({createdAt:-1})

        res.json({success:true, bookings})

    } catch (e) {
        console.log(e.message);
        res.json({success:false,message: e.message});  
    }
    
}

//Api to get owner bookings 
export const getOwnerBookings = async (req,res) => {
    try {
        
        if(req.user.role !== "owner" ) return res.json({success:false,message:"Not an owner."})
        const bookings = await Booking.find({owner: req.user._id}).populate("car user").select("-user.password").sort({createdAt:-1})

        res.json({success:true, bookings})

    } catch (e) {
        console.log(e.message);
        res.json({success:false,message: e.message});  
    }
    
} 
     
//Api to change booking status 
export const changeBookingStatus = async (req,res) => {
    try {
        
        const {_id} = req.user;
        const {bookingId,status } = req.body;

        const booking = await Booking.findById(bookingId)

        if(booking.owner.toString() !== _id.toString()) return res.json({success:false,message:"Unauthorized"})
        
        booking.status = status;
        await booking.save();

        res.json({success:true,message:"Status Updated"})

    } catch (e) {
        console.log(e.message);
        res.json({success:false,message: e.message});  
    }
    
} 

