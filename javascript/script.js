// array for the list of airlines
const airlines = ["Aer Lingus", "Ryanair", "British Airways", "TUI"];


// lightmode fuction
function lightMode() {
    var element = document.body; // create an element varable

    element.className = "light-mode"; // change element style to light-mode
}

// darkmode fucntion
function darkMode() {
    var element = document.body; // create an element varable

    element.className = "dark-mode"; // change element style to dark-mode
}

// check in submit function
function checkin() {

    // tell the user there checkin was sugsesfull
    document.getElementById("checkin").innerHTML = "You successfully cheaked in";
}

// search for flights function
let flights = button => {
    let element = document.getElementById("flights") // button element
    let hidden = element.getAttribute("hidden") // get the hidden state

    // check if the element is hidden
    if (hidden) {
        element.removeAttribute("hidden"); // remove hidden
    } else {
        element.setAttribute("hidden", "hidden"); // set hidden
    }
}

// Display Airlines function
function displayAirlines() {
    // create a varable for airline-list id
    const airlineList = document.getElementById('airline-list');

    airlines.forEach(element => {
        // add item to airlineList
        const listItem = document.createElement('li');

        // display the item
        listItem.textContent = element;
        airlineList.appendChild(listItem);

        // let us know if the function executed
        console.log("Display Airlines")
    });
}

// Call display airlines function
displayAirlines();