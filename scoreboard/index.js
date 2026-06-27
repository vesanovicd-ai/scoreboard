let count1 = 0 
let count2 = 0 



let firstScore = document.getElementById("first-score")
let secondScore = document.getElementById("second-score")

function addOneA(){
    count1 += 1
    firstScore.textContent = count1
}
function addTwoA(){
    count1 += 2
    firstScore.textContent = count1
}
function addThreeA(){
    count1 += 3
    firstScore.textContent = count1
}

function addOneB(){
    count2 += 1
    secondScore.textContent = count2
}
function addTwoB(){
    count2 += 2
    secondScore.textContent = count2
}
function addThreeB(){
    count2 += 3
    secondScore.textContent = count2
}


function resetButton1(){
    count1 = 0 
    firstScore.textContent = 0 
}

function resetButton2(){
    count2 = 0 
    secondScore.textContent = 0 
}
function resetGame(){
    count1 = 0 
    count2 = 0 
    firstScore.textContent = 0 
    secondScore.textContent = 0
}