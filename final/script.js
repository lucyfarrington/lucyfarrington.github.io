//still need to FORMAT NUMBERS like "(___) ___-____";
//add another element-- randomizing colors? changing mnumber order? randomized size?
const phoneDisplay = document.querySelector("#phone-display");
const submitButton = document.querySelector("#submit-button");
const clearButton = document.querySelector("#clear-button");
const numberButtons = document.querySelectorAll(".number-button");

let phoneNumber = "";

numberButtons.forEach(button => {
  button.addEventListener("click", function(){


    if (phoneNumber.length < 10) {

      phoneNumber +=button.textContent.trim();
phoneDisplay.textContent= phoneNumber;
  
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
