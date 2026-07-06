import { useState } from "react";

function BidForm({ onPlaceBid }) {
  const [bidder, setBidder] = useState("");
  const [amount, setAmount] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!bidder.trim()) {
      newErrors.bidder = "Bidder name is required";
    }

    if (!amount || Number(amount) <= 0) {
      newErrors.amount = "Enter a valid bid amount";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    onPlaceBid({
      bidder,
      amount: Number(amount),
    });

    setAmount("");
  }

  return (
    <section className="card">
      <h2>Place New Bid</h2>

      <form
        className="bid-form"
        onSubmit={handleSubmit}
      >
        <label htmlFor="bidder">
          Bidder Name
        </label>

        <input
          id="bidder"
          aria-label="Bidder Name"
          type="text"
          value={bidder}
          onChange={(e) =>
            setBidder(e.target.value)
          }
          className={
            errors.bidder ? "input-error" : ""
          }
        />

        {errors.bidder && (
          <small className="error-text">
            {errors.bidder}
          </small>
        )}

        <label htmlFor="amount">
          Bid Amount
        </label>

        <input
          id="amount"
          aria-label="Bid Amount"
          type="number"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
          className={
            errors.amount ? "input-error" : ""
          }
        />

        {errors.amount && (
          <small className="error-text">
            {errors.amount}
          </small>
        )}

        <button type="submit">
          Place Bid
        </button>
      </form>
    </section>
  );
}

export default BidForm;