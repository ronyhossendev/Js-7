let number = document.getElementById("number");
let pin = document.getElementById("pin");
let btn = document.getElementById("btn");
let loginScreen = document.getElementById("loginScreen");
let dashboarScreen = document.getElementById("dashboarScreen");
let addmoneyamount = document.getElementById("addmoneyamount");
let pinNumber = document.getElementById("pinNumber");
let addMoneybtn = document.getElementById("addMoneybtn");
let blance = document.getElementById("blance");
let cashoutbtn =document.getElementById("cashoutbtn")
let logOut =document.getElementById("logOut")
let errorTwo = document.getElementById("errorTwo")

btn.addEventListener("click", () => {
  if (number.value == "1234" && pin.value == "1234") {
    loginScreen.style.display ="none";
    dashboarScreen.style.display ="block";
  } else {
    error.style.display="block"
  }
});

addMoneybtn.addEventListener("click", () => {
   if (addmoneyamount.value >0 && pin.value =="1234") {
     let addAmount = parseInt(addmoneyamount.value);
    let blncAmount = parseInt(blance.innerText);
    blance.innerHTML=addAmount+ blncAmount
   }
else{
    errorTwo.style.display="block"
}
});

cashoutbtn.addEventListener("click", () => {
    let addAmount = parseInt(addmoneyamount.value);
    let blncAmount = parseInt(blance.innerText);
    
    blance.innerHTML=blncAmount-addAmount

});

logOut.addEventListener("click", function name(params) {
    dashboarScreen.style.display="none"
    loginScreen.style.display="block"
})