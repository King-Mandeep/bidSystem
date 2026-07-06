function BidHistory({ bids }) {
  return (
    <section className="card history-card">
      <h2>Recent Bids</h2>

      {bids.length === 0 ? (
        <div className="empty-state">
          No bids found
        </div>
      ) : (
        <div className="history-list">

          {bids.map((bid, index) => (
            <div
              className="history-item"
              key={index}
            >
              <div>
                <h3>{bid.bidder}</h3>

                <small>{bid.time}</small>
              </div>

              <div className="history-amount">
                ₹ {bid.amount}
              </div>
            </div>
          ))}

        </div>
      )}
    </section>
  );
}

export default BidHistory;