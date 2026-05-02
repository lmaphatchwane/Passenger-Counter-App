 // Grab the count-el paragraph
let countEl = document.getElementById("count-el"); 

 // Grab the save-el paragraph
let saveEl = document.getElementById("save-el");

// Initialize the count as 0
let count = 0;

 console.log(saveEl);

// Listen for clicks on the increment button
function increment() {
    // Increment the count variable when the button is clicked (log it out after incrementing)
    count += 1;

// Change the count-el in the HTML to reflect the new count
    countEl.innerText = count; // innerText is that 0 in the HTML file. It is the text that's inside the element with the ID "count-el".
}



function save() {
    console.log(count)


// 2. Create a variable that holds the count and a separator
    let countStr = count + " - ";
    
    // 3. Add that string to the existing text in saveEl
    // We use += so it appends (adds to) the existing text instead of replacing it
    saveEl.textContent += countStr;
    countEl.textContent = 0;
    count = 0;
}

//  function resetCount() {
//      // 1. Set the variable back to 0/
//      count = 0;
    
//      // 2. Update the display on the screen
//      countEl.innerText = count;
    
//     console.log("Counter reset to 0");
//  }




