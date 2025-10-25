var userInput = document.getElementById("userNumInput");
var submitBtn = document.getElementById("submitBtn")

var rndNum = Math.floor(Math.random()*11);
console.log(rndNum)
submitBtn.addEventListener("click",()=>{
var userNum = userInput.value;
    if(userNum == rndNum){
       document.getElementById("res").innerText = "You Win!"
    }
    else{
       document.getElementById("res").innerText = "You lose!"
    }
})

