const phonedisplay = document.querySelector("#phone-display");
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
    button.style.backgroundcolor=randomcolors();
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
          window.alert("Phone number must consist of 10 digits");  }
       
      function randomColors(){
         return '#' + Math.floor(Math.random() * 16777215).toString(16);
      }
    });
