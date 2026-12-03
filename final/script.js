//still need to FORMAT NUMBERS like "(___) ___-____";
//add another element-- randomizing colors? changing mnumber order? randomized size?
const phoneDisplay = document.querySelector("#phone-display");
const submitButton = document.querySelector("#submit-button");
const clearButton = document.querySelector("#clear-button");
const numberButtons = document.querySelectorAll(".number-button");

let phoneNumber = "";

//format numbers
//(___) ___-____
//function formatPhoneNumber(number){
 // let format="";
//  if (number.length < 0) {
 //   format = "(" + number.substring(0,3);
 // }

//  if (number.length >=4) {
    //format += ")" + number.substring(0,3);
//  }
 //  if (number.length >=7) {
 //   format += "-" + number.substring(6,10);
 // }

 // return format;}

  
numberButtons.forEach(button => {
  button.addEventListener("click", function(){


    if (phoneNumber.length < 10) {

      phoneNumber +=button.textContent.trim();
phoneDisplay.textContent= formatphoneNumber(phoneNumber);}
    
     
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
