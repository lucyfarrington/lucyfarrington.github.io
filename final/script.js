//still need to FORMAT NUMBERS like "(___) ___-____";
//add another element-- randomizing colors? changing mnumber order? randomized size?
const phoneDisplay = document.querySelector("#phone-display");
const submitButton = document.querySelector("#submit-button");
const clearButton = document.querySelector("#clear-button");
const numberButtons = document.querySelectorAll(".number-button");

let phoneNumber = "";


//(___) ___-____
function formatPhoneNumber(number) {
  let formatted = "";

  if (number.length > 0) {
    formatted = "(" + number.substring(0, 3);
  }

  if (number.length >= 4) {
    formatted += ") " + number.substring(3, 6);
  }

  if (number.length >= 7) {
    formatted += "-" + number.substring(6, 10);
  }

  return formatted;}

  // shuffle number order
function NumberShuffle() {
  const keypad=document.querySelector(".keypad");

  for (let i =keypad.children.length; i > 0; i--) {
    const randomnumber = Math.floor(Math.random() * i);
    keypad.appendChild(keypad.children[randomnumber]);
  }
}

  
numberButtons.forEach(button => {
  button.addEventListener("click", function(){


    if (phoneNumber.length < 10) {
      phoneNumber +=button.textContent.trim();
phoneDisplay.textContent= formatPhoneNumber(phoneNumber);
      NumberShuffle();

      // color randomizing

       const randomColor = "#" + Math.floor(Math.random() * 16777215)
            .toString(16)
button.style.backgroundColor = randomColor;
    }
  });
});

  //clear button
 clearButton.addEventListener("click", function() {
    phoneNumber = "";
    phoneDisplay.textContent ="(___) ___-____";
});

  //submitting

    submitButton.addEventListener("click", function() {
      if (phoneNumber.length === 10){
        window.alert("Number Entered:" + phoneNumber);
                     } else {
          window.alert("Phone number must consist of 10 digits to submit ");  }
    
    });
