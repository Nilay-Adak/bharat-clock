import React, { useEffect, useState } from "react";
import "./App.css";

import ClockHeading from "./components/ClockHeading";
import ClockTime from "./components/ClockTime";
import ClockDate from "./components/ClockDate";
import ClockLocation from "./components/ClockLocation";

function App() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      const timeOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        hourCycle: "h12",
      };

      const dateOptions = {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "long",
        year: "numeric",
      };

      setTime(new Intl.DateTimeFormat("en-IN", timeOptions).format(now));
      setDate(new Intl.DateTimeFormat("en-IN", dateOptions).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="main">
      <div className="card">
        <ClockHeading />

        <div className="clock-box">
          <ClockTime time={time} />
          <ClockDate date={date} />
        </div>

        <ClockLocation />
      </div>
    </div>
  );
}

export default App;