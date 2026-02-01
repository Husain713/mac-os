import React, { useState, useEffect } from 'react'



const DateAndTime = () => {

 const [dateTime, setDateTime] = useState("");


  useEffect(() => {
    // Update every second
    const timer = setInterval(() => {
      setDateTime(updateDateTime);
    }, 1000);

    // Cleanup on unmount
    return () => clearInterval(timer);
  }, []);


    function padZero(num) {
        return num < 10 ? "0" + num : num;
    }

        // Function to update date and time
    function updateDateTime() {
        const locale = 'en';
        const now = new Date();

        // Extract date components
        const day = now.toLocaleDateString(locale, { weekday: 'short' });
        const date = padZero(now.getDate());
        const month = now.toLocaleDateString(locale, { month: 'short' }); // Months are 0-based
        const year = now.getFullYear();

        // Format: HH:MM AM
        const time = now.toLocaleTimeString(locale, { hour: 'numeric', hour12: true, minute: 'numeric' });

        const formattedDateTime = `${day} ${date} ${month} ${year} ${time}`;

        // Display in the HTML element
        // document.getElementById("clock").textContent = formattedDateTime;
        return formattedDateTime;
    }

    
    return (
    <div>
        {dateTime}
    </div>
  )
}

export default DateAndTime
