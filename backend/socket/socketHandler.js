import { auctionState } from "./auctionState.js";
import { sanitizeInput } from "../utils/sanitize.js";

function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log(`Client connected: ${socket.id}`);

    // Send current auction state to newly connected client
    socket.emit("auction_state", {
      bids: auctionState.bids,
      highestBid: auctionState.highestBid,
    });

    socket.on("place_bid", (data) => {
      const bidder = sanitizeInput(data.bidder);
      const amount = Number(data.amount);

      if (!bidder || isNaN(amount) || amount <= 0) {
        socket.emit("bid_error", "Invalid bid.");
        return;
      }

      const bid = {
        bidder,
        amount,
        time: new Date().toLocaleTimeString(),
      };

      auctionState.bids.push(bid);

      if (
        !auctionState.highestBid ||
        amount > auctionState.highestBid.amount
      ) {
        auctionState.highestBid = bid;
      }

      console.log(
        "[Analytics] User interacted with Real-Time Bidding POC"
      );

      io.emit("auction_state", {
        bids: auctionState.bids,
        highestBid: auctionState.highestBid,
      });
    });

    socket.on("disconnect", () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
}

export default socketHandler;