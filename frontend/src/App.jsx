import Header from "./components/header.jsx";
import socket from "./socket.js";
import HighestBidCard from "./components/highestBidCard.jsx";
import { useEffect, useState } from "react";
import BidForm from "./components/bidForm.jsx";
import BidHistory from "./components/bidHistory.jsx";
import "./App.css";

function App() {
const [highestBid, setHighestBid] = useState(null);
const [bids, setBids] = useState([]);
const [connected, setConnected] = useState(false);

 function handlePlaceBid(data) {

  socket.emit("place_bid", data);

}


useEffect(() => {

  socket.on("connect", () => {
    setConnected(true);
  });

  socket.on("disconnect", () => {
    setConnected(false);
  });

  socket.on("auction_state", (data) => {
    setHighestBid(data.highestBid);
    setBids(data.bids);
  });

  return () => {
    socket.off("connect");
    socket.off("disconnect");
    socket.off("auction_state");
  };

}, []);

  return (
    <div className="container">

    <Header connected={connected} />

    <div className="top-section">

        <HighestBidCard
            highestBid={highestBid}
        />

        <BidForm
            onPlaceBid={handlePlaceBid}
        />

    </div>

    <BidHistory
        bids={bids}
    />

</div>
  );
}

export default App;