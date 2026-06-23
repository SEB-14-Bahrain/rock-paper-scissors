/*-------------- Constants --------------*/
const choicesArr = ['rock', 'paper', 'scissors']

/*-------------- Variables --------------*/
let userChoice = ''
let computerChoice = ''
let winner = ''

/*------ Cached Element References ------*/
const choices = document.querySelector('#choices')

const rock = document.querySelector('#rock')
const paper = document.querySelector('#paper')
const scissors = document.querySelector('#scissors')

const reset = document.querySelector('#reset')

const resultDisplay = document.querySelector('#result-display')
console.log(resultDisplay)
/*----------- Event Listeners -----------*/
choices.addEventListener('click', function(event){
    userChoice = event.target.id

    if (userChoice === 'rock'){
        paper.disabled = true
        scissors.disabled = true
    } else if (userChoice === 'paper') {
        rock.disabled = true
        scissors.disabled = true
    } else {
        rock.disabled = true
        paper.disabled = true
    }

    // computer makes a choice
    let randomIndex = Math.floor(Math.random() * 3)
    computerChoice = choicesArr[randomIndex]

    // decide winner
    // if user chooses rock and computer chooses rock = tie
    // if user chooses paper && computer chooses paper = tie
    // if user === scissors && computer === scissors; tie
    // (if user === computer --> tie)

    // if user === rock and computer === scissors; user wins
    // if user === paper && computer === rock; user wins
    // if user === scissors && comptuer === paper; user wins
    // anything else; computer wins

    if (userChoice === computerChoice){
        winner = 'both' // tie
    } else if (userChoice === 'rock' && computerChoice === 'scissors' || userChoice === 'paper' && computerChoice === 'rock' || userChoice === 'scissors' && computerChoice === 'paper') {
        winner = 'You!' // user
    } else {
        winner = 'Computer'
    }


    resultDisplay.textContent = `Computer chose: ${computerChoice}. You chose ${userChoice}. Winner is: ${winner}`

    console.log('userChoice: ', userChoice)
    console.log('computerChoice: ', computerChoice)
})

reset.addEventListener('click', function(){
    paper.disabled = false
    scissors.disabled = false
    rock.disabled = false
    resultDisplay.textContent = ''
})

/*-------------- Functions --------------*/
