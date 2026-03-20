const bookings = [
  {
    id: "123",
    user: "user1",
    room: "room4",
    status: "confirmed",
    createdAt: "2026-03-16",
  },
  {
    id: "124",
    user: "user2",
    room: "room2",
    status: "pending",
    createdAt: "2026-03-17",
  },
  {
    id: "125",
    user: "user3",
    room: "room1",
    status: "cancelled",
    createdAt: "2026-03-18",
  },

  // New 10 bookings
  {
    id: "126",
    user: "user4",
    room: "room3",
    status: "confirmed",
    createdAt: "2026-03-19",
  },
  {
    id: "127",
    user: "user5",
    room: "room5",
    status: "pending",
    createdAt: "2026-03-20",
  },
  {
    id: "128",
    user: "user6",
    room: "room2",
    status: "cancelled",
    createdAt: "2026-03-21",
  },
  {
    id: "129",
    user: "user7",
    room: "room6",
    status: "confirmed",
    createdAt: "2026-03-22",
  },
  {
    id: "130",
    user: "user8",
    room: "room1",
    status: "pending",
    createdAt: "2026-03-23",
  },
  {
    id: "131",
    user: "user9",
    room: "room7",
    status: "confirmed",
    createdAt: "2026-03-24",
  },
  {
    id: "132",
    user: "user10",
    room: "room3",
    status: "cancelled",
    createdAt: "2026-03-25",
  },
  {
    id: "133",
    user: "user11",
    room: "room8",
    status: "pending",
    createdAt: "2026-03-26",
  },
  {
    id: "134",
    user: "user12",
    room: "room9",
    status: "confirmed",
    createdAt: "2026-03-27",
  },
  {
    id: "135",
    user: "user13",
    room: "room10",
    status: "pending",
    createdAt: "2026-03-28",
  },
];


const booking = async (req, res)=>{
    try{
          res.json(bookings);

    }catch(error){
        console.log(error)
        res.status(500).json({
            message: "Internal server error"
        })
    }

} 

export default booking