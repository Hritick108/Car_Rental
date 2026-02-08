import { useEffect, useState } from "react";
import { assets, dummyDashboardData } from "../../assets/assets";
import Title from "../../components/owner/Title";
import { useAppContext } from "../../context/AppContext";

const Dashboard = () => {
  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  });

  const {isOwner, axios, currency} = useAppContext();

  const dashBoardCards = [
    { title: "Total Cars", value: data.totalCars, logo: assets.carIconColored },
    {
      title: "Total Bookings",
      value: data.totalBookings,
      logo: assets.listIconColored,
    },
    {
      title: "Pending Bookings",
      value: data.pendingBookings,
      logo: assets.cautionIconColored,
    },
    {
      title: "Completed Bookings",
      value: data.completedBookings,
      logo: assets.listIconColored,
    },
  ];

  const fetchDashBoardData = async () => {
    try {
      const {data} = await axios.get('/api/owner/dashboard');
      if(data.success) {
        setData(data.dashboardData)
      } else {
        toast.error(data.message)
      }
    } catch (e) {
      toast.error(e.message)
    }
  }


  useEffect(() => {
    if(isOwner){
      fetchDashBoardData();
    }
  }, [isOwner]);

  return (
    <div className="pt-10 pl-4 md:pt-12 flex-1">
      <Title
        title="Admin Dashboard"
        subtitle="Monitor overall platform performance including total cars, bookings, revenue, and recent activities "
        className="mt-5 ml-5"
      />

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 my-8 max-w-3xl ">
        {dashBoardCards.map((cards, index) => (
          <div
            key={index}
            className="flex border border-borderColor justify-between gap-2 rounded-md p-4 "
          >
            <div>
              <h1 className="text-xs text-gray-500 mb-1">{cards.title}</h1>
              <p className="text-lg font-semibold ">{cards.value}</p>
            </div>
            <div className="size-10 rounded-full bg-primary/10  flex items-center justify-center " >
              <img className="size-4 " src={cards.logo} alt="car-icon" />
            </div>
          </div>
        ))}
      </div>

      <div className=" flex flex-wrap items-start gap-6 mb-6 w-full  " >

            {/* Recent Bookings */}
        <div className=" p-5 md:p-6 rounded-md w-full max-w-lg border border-borderColor  ">
          <h1 className="text-lg font-medium" >Recent Bookings</h1>
          <p className="text-sm text-gray-500">Latest Customer Booking</p>
          {data.recentBookings.map((booking,index)=>(
            <div key={index} className="mt-4 flex items-center justify-between  ">
              <div className="flex items-center gap-2">
                <div className="size-12 bg-primary/10 flex items-center justify-center rounded-full ">
                  <img src={assets.listIconColored} className="size-5" alt="list-Icon"  />
                </div>
                <div className="">
                  <p className="">{booking.car.brand} {booking.car.model}</p>
                  <p className="text-sm text-gray-500">{booking.createdAt.split('T')[0]}</p>
                </div>
              </div>

                <div className="flex items-center gap-2 font-medium">
                <p className="text-sm text-gray-500">{currency}{booking.price}</p>  
                <p className="rounded-full border border-borderColor p-0.5 px-3 text-sm">{booking.status}</p>
                </div>              
            </div>
          ))}            
        </div>

            {/* Monthly Revenue */}
        <div className="border border-borderColor rounded-md p-4 md:p-6 w-full md:max-w-xs">
          <h1 className="text-lg font-medium">Monthly Revenue</h1>
          <p className="text-gray-500">Revenue For Current Month</p>
          <p className="mt-2 text-3xl font-semibold text-primary">{currency}{data.monthlyRevenue}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
