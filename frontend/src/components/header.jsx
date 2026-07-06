function Header({ connected }) {

  return (

    <header className="header">

      <div>
        <h1>Charity Auction</h1>

        <p>Real-Time Bidding Dashboard</p>
      </div>

      <div className="connection-status">

        <span
          className={
            connected
              ? "online-dot"
              : "offline-dot"
          }
        ></span>

        {connected
          ? "Connected"
          : "Connecting..."}

      </div>

    </header>

  );

}

export default Header;