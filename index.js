// setting up events so that when we click on the buttons it does something in the js which then modifies the code

const body = document.getElementsByTagName("body")[0] // this gets the 1st element in the BODY list
body.style.backgroundColor = "pink"   // this changes the whole body of the page pink

// When we click on the buttons the colour changes
// Events allow us to run code when something happens (OnClick function)

function setColor(name) {               // "name" is the parameter (placeholder) for the colour we want to set the background to
    body.style.backgroundColor = name;
}

function randomColor() {
 // R G B  stands for the three primary colours (red, green, blue). Mixed together can create every colour. These values go from 0-255
    const red = Math.round(Math.random() * 255)    // Math.random() generates random value for us between 0-1   We then take that and multiply it by 255, this gives us some value between 0-255    Math.round() Simply rounds it to a whole number for us
    const green = Math.round(Math.random() * 255)
    const blue = Math.round(Math.random() * 255)
    
    const color = `rgb(${red}, ${green}, ${blue})`   // this imbeds the number variables all into a string
    body.style.backgroundColor = color;
}

// Now we can call the random color function to make it dynamic on the webpage
randomColor();


// Quick Summary:  using R G B, (0, 0, 0 ) would create black!  (255, 255, 255) would create white!