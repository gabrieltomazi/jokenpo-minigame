let p = document.querySelector(".message")
let yourScore = document.querySelector("#your-score")
let machineScore = document.querySelector("#machine-score")
let yourScorevalue = 0
let machineScorevalue = 0

function playHuman(humanChoice) {
    winner(humanChoice, machineChoice())
}


function machineChoice() {
    const choices = ['paper', 'rock', 'scissors']
    let choice = Math.floor(Math.random() * 3)
    return choices[choice]
}


function winner(human, machine) {
    console.log(human, machine)
    if (human === machine) {
        p.innerHTML = "Empate!"

    } else if (
        (human === 'paper' && machine === 'rock') ||
        (human === 'rock' && machine === 'scissors') ||
        (human === 'scissors' && machine === 'paper')
    ) {
        yourScorevalue++
        yourScore.innerHTML = yourScorevalue
        p.innerHTML = "Você ganhou!"

    } else {
        machineScorevalue++
        machineScore.innerHTML = machineScorevalue
        p.innerHTML = "Você perdeu!"
    }
}