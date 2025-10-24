// Flight summary object
const flightSummary = {
    departAirport: 'Dublin',
    arrivalAirport: 'Malaga',
    date: '18-06-2023'
};

// Checkin summary function
function checkinSummary() {
    // create a varable and put the parent element into it
    const summary = document.getElementById('checkin-summary');

    // display ckeckin summary object
    summary.innerHTML = `
        <p>Departure: ${flightSummary.departAirport}</p>
        <p>Arrival: ${flightSummary.arrivalAirport}</p>
        <p>Date: ${flightSummary.date}</p>
        `;
    console.log(flightSummary.date);
}

// Call checkin function
checkinSummary()