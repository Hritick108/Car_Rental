import { useEffect, useState } from "react"
import Title from "../../components/owner/Title";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ManageBookings = () => {

     const {axios,currency} = useAppContext();

  const [bookings,setBookings] = useState([]);

  const fetchOwnerBooking = async () => {
    
    try {
      const {data} = await axios.get('/api/bookings/owner');
      data.success ? setBookings(data.bookings) : toast.error(data.message);
    } catch (error) {
     toast.error(error.message);
    }
  }
    const changeBookingStatus = async (bookingId, status) => {
      console.log(status);
      
    
    try {
      const {data} = await axios.post('/api/bookings/change-status',{bookingId,status});
      if(data.success){
        toast.success(data.message)
      }else {
        toast.error(data.message)
      }
    } catch (error) {
     toast.error(error.message);
    }
  }

  useEffect(()=>{
    fetchOwnerBooking();
  },[])
  
  return (
    <div className="px-4 md:px-10 pt-10 w-full">
      <Title title='Manage Bookings' subtitle='Track all customer bookings, approve or cancel request and manage booking status' />
      
      <div className="border border-borderColor w-full max-w-3xl mt-6 rounded-md overflow-hidden ">

        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="text-gray-500" >
            <tr>
              <th className="p-3 font-medium" >Car</th>
              <th className="p-3 font-medium max-md:hidden" >Date Range</th>
              <th className="p-3 font-medium" >Total</th>
              <th className="p-3 font-medium max-md:hidden" >Status </th>
              <th className="p-3 font-medium" >Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking,index)=>(
              <tr key={index} className="border-t border-borderColor to-gray-500">
                <td className="p-3 flex items-center gap-3">
                  <img src={booking.car.image} alt="" className="size-12 aspect-square rounded-md object-cover" />
                    <p className="font-medium max-md:hidden">{booking.car.brand} {booking.car.model}</p>
                </td>

                <td className="p-3 max-md:hidden">{booking.pickUpDate.split('T')[0]} to {booking.returnDate.split('T')[0]}</td>
                <td className="p-3 ">{currency}{booking.car.pricePerDay}/day</td>

                <td className="p-3 max-md:hidden">
                  <span className={`px-3 py-1 rounded-full text-xs `}>
                  </span>
                  offline
                </td>

                <td className="p-3 ">
                  {booking.status === 'pending' ? (
                    <select onChange={(e)=> changeBookingStatus(booking._id,e.target.value)} value={booking.status} className="px-2 py-1.5 mt-1 text-gray-500 border border-borderColor rounded-md outline-none">
                      <option value="pending">Pending</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="confirmed">Confirmed</option>
                    </select>
                  ): (
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${booking.status === 'confirmed' ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500' }`}>{booking.status}</span>
                  )}
                </td>
                
              </tr>
            ))}
          </tbody>

        </table>
        
      </div>

    </div>
  )
}

export default ManageBookings