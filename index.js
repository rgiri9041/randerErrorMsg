let btn = document.getElementById("btn")
let errorMsg = document.getElementById("error")


function erroMsg(){
    errorMsg.innerText = "Sorry Something Went Wrong!"
}

btn.addEventListener("click", erroMsg)


