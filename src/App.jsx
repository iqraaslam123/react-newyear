// NewYearCountdown.jsx
import React from "react";
import { useEffect, useState } from "react";
import Confetti from "react-confetti";
import "./App.css";

export default function NewYearCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isNewYear, setIsNewYear] = useState(false);

  useEffect(() => {
    const targetDate = new Date(`Jan 1, ${new Date().getFullYear() + 1} 00:00:00`);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        setIsNewYear(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="countdown-container">
      <h1 className="heading">Countdown with React 🔥</h1>
      {isNewYear && <Confetti width={window.innerWidth} height={window.innerHeight} />}
      <h1 className={`countdown-title ${isNewYear ? 'celebrate' : ''}`}>
        {isNewYear ? "🎉 Happy New Year! 🎉" : "New Year Countdown"}
      </h1>
      {!isNewYear ? (
        <div className="time-units">
          <div className="time-unit">
            <p>{timeLeft.days.toString().padStart(2, '0')}</p>
            <span>Days</span>
          </div>
          <div className="time-unit">
            <p>{timeLeft.hours.toString().padStart(2, '0')}</p>
            <span>Hours</span>
          </div>
          <div className="time-unit">
            <p>{timeLeft.minutes.toString().padStart(2, '0')}</p>
            <span>Minutes</span>
          </div>
          <div className="time-unit">
            <p>{timeLeft.seconds.toString().padStart(2, '0')}</p>
            <span>Seconds</span>
          </div>
        </div>
      ) : (
        <div className="celebration-message">
          Welcome to {new Date().getFullYear()}! 🎊
        </div>
      )}
    </div>
  );
}


// import { useEffect, useState } from "react";

// export default function NewYearCountdown() {
//   const [timeLeft, setTimeLeft] = useState({});

//   useEffect(() => {
//     const targetDate = new Date(`January 1, ${new Date().getFullYear() + 1} 00:00:00`);

//     const timer = setInterval(() => {
//       const now = new Date();
//       const difference = targetDate - now;

//       if (difference <= 0) {
//         clearInterval(timer);
//         setTimeLeft({ message: "🎉 Happy New Year!" });
//         return;
//       }

//       setTimeLeft({
//         days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//         minutes: Math.floor((difference / (1000 * 60)) % 60),
//         seconds: Math.floor((difference / 1000) % 60),
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>New Year Countdown</h1>

//       {timeLeft.message ? (
//         <h2>{timeLeft.message}</h2>
//       ) : (
//         <h2>
//           {timeLeft.days}d : {timeLeft.hours}h : {timeLeft.minutes}m : {timeLeft.seconds}s
//         </h2>
//       )}
//     </div>
//   );
// }
 

