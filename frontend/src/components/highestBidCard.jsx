function HighestBidCard({ highestBid }) {
  return (
    <section className="card highest-card">
      <h2>Current Highest Bid</h2>

      {highestBid ? (
        <>
          <h1 className="amount">
            ₹ {highestBid.amount}
          </h1>

          <p className="bidder">
            By {highestBid.bidder}
          </p>

          <small className="time">
            {highestBid.time}
          </small>
        </>
      ) : (
        <>
          <h3>No bids yet</h3>

          <p className="empty-text">
            Place the first bid!
          </p>
        </>
      )}
    </section>
  );
}

export default HighestBidCard;