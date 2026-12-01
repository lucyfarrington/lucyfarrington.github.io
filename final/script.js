const phoneDisplay = document.querySelector("#phone-display");
const submitButton = document.querySelector("#submit-button");
const clearButton = document.querySelector(".clear-button");
const numberButtons = document.querrySelectorAll(".number-button");

let phoneNumber = "";


//clicking the buttons
numberButtons.forEach(button => {
  button.addEventListener("click", function(){


    if (phoneNumber.length < 10) {

      phoneNumber += button.textContent();
phoneDisplay.textContent= formatPhoneNumber(phoneNumber);
    }
  });
});

  //clear button function
  clearButton.addEventListener("click", function() {
    phoneNumber = "";
    phoneDisplay.textContent ="(___) ___-____";
});

  //submitting
    submitButton.addEventListener("click", function() {
      if (phoneNumber.length === 10){
        window.alert("Number Entered:" + (phoneNumber)
                     } else {
          window.alert("Phone number must consist of 10 digits");  }
    });
