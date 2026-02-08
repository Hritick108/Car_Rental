import imagekit from "../configs/imageKit.js";
import Booking from "../models/Booking.js";
import Car from "../models/car.js";
import User from "../models/User.js";
import fs from 'fs';

export const changeRoleToOwner = async (req, res) => {
  try {
    const { _id } = req.user;

    const updateResponse = await User.findByIdAndUpdate(_id, { role: "owner" });
    console.log(updateResponse);
    res.json({ success: true, message: "User role updated successfully." });
  } catch (e) {
    console.log(`Error while updating user Role to Owner ${e.message}`);
    res.json({
      success: false,
      message: `Error while updating user Role to Owner ${e.message}`,
    });
  }
};


// API to list Car

export const addCar = async(req,res) =>{

  try {
    const {_id} = req.user;
    let car = JSON.parse(req.body.carData);
    const imageFile = req.file;

    // upload image using image-kit 
    const fileBuffer = fs.readFileSync(imageFile.path);
    const response = await imagekit.upload({
      file:fileBuffer,
      fileName: imageFile.originalname,
      folder:'/cars'
    }) 

    //optimization through imagekit url transformation
    var optimizedImageUrl = imagekit.url({
      path:response.filePath,
      transformation : [
        {width:'1280'}, // Width resizing
        {quality:'auto'}, // Auto compression
        {format:'webp'} // Convert to modern format
      ]
    });

    const image = optimizedImageUrl;
    await Car.create({...car,owner:_id,image})

    res.json({success:true,message:"Car added."})

  } catch (e) {
    console.log(e.message)
    res.json({success:false,message:e.message })
    
  }
}


//Api to list car owners 

export const getOwnerCars = async (req,res) =>{
  
  try {
    
    const {_id} = req.user;
    const cars = await Car.find({owner:_id}); // list of cars whose owner property matches to this user id 
    return res.json({success:true, cars})

  } catch (e) {
    console.log(e.message)
    res.json({success:false,message:e.message })
    
  }  
}

//Api to toogle Car Availability
export const toggleCarAvailability = async (req,res) => {
  try {

    const {_id} = req.user;
    const {carId} = req.body;
    const car = await Car.findById(carId); // list of cars whose owner property matches to this user id 
    if (!car) return res.json({ success: false, message: "Car not found" });
    console.log(car)
    if(car.owner._id.toString() !== _id.toString()) return res.json({success:false,message: "Unauthorized"});
    car.isAvailable = !car.isAvailable;
    await car.save();
    return res.json({success:true , message:'Availability Toggled'})
    
  } catch (e) {
    console.log(e.message)
    res.json({success:false,message:e.message })   
  }
}

//Delete a car 

export const deleteCar = async (req,res) => {
  try {

    const {_id} = req.user;
    const {carId} = req.body;
    const car = await Car.findById(carId); // list of cars whose owner property matches to this user id 
    console.log(car);
    if(car.owner._id.toString() !== _id.toString()) return res.json({success:false,message: "Unauthorized"});
    car.owner = null;
    car.isAvailable = false;
    await car.save();
    return res.json({success:true,message:"Car deleted Sucessfully"})
    
  } catch (e) {
    console.log(e.message)
    res.json({success:false,message:e.message })   
  }

}

// Api to get Dashboard Data

export const getDashboardData = async(req,res) => {
  
  try {
    const {_id,role} = req.user;
    if(role != 'owner') return res.json({success: false , message: 'Unauthorized'})
    const cars = await Car.find({owner: _id});
    
    const bookings = await Booking.find({owner:_id}).populate('car').sort({createdAt: -1});

    const pendingBookings = await Booking.find({owner:_id,status:"pending"})
    const completedBookings = await Booking.find({owner:_id,status:"confirmed"})

    //Calculate monthly revenue from bookings where status is confirmed 
    const monthlyRevenue = bookings.slice().filter(booking => booking.status === 'confirmed').reduce((acc,booking)=> acc + booking.price,0)

    const dashboardData = {
      totalCars: cars.length,
      totalBookings: bookings.length,
      pendingBookings:pendingBookings.length,
      completedBookings:completedBookings.length,
      recentBookings:bookings.slice(0,3),
      monthlyRevenue
    }

    res.json({success:true,dashboardData});
    
  } catch (e) {
    console.log(e.message)
    res.json({success:false,message:e.message })  
  }
}

//Api to update user image 
export const updateUserImage = async (req,res) => {
  try {

    const {_id} = req.user;
    
    const imageFile = req.file;

    // upload image using image-kit 
    const fileBuffer = fs.readFileSync(imageFile.path);
    const response = await imagekit.upload({
      file:fileBuffer,
      fileName: imageFile.originalname,
      folder:'/users'
    }) 

    //optimization through imagekit url transformation
    var optimizedImageUrl = imagekit.url({
      path:response.filePath,
      transformation : [
        {width:'1280'}, // Width resizing
        {quality:'auto'}, // Auto compression
        {format:'webp'} // Convert to modern format
      ]
    });

    const image = optimizedImageUrl;
    await User.findByIdAndUpdate(_id,{image});

    return res.json({success:true,message:"Image Updated"})
    
  } catch (e) {
    console.log(e.message)
    res.json({success:false,message:e.message })   
  }

}