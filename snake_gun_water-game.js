//Function for Computer Choice
const ComputerChoice = () => {
        return Math.floor(Math.random() * 3);
    }

//Function for User Choice
const UserChoice = () => {
    while (true) {
        let userChoice = prompt("Enter S for Snake, G for Gun, W for Water")
        if (userChoice === null) {
            return false
        } else {
            userChoice = userChoice.toUpperCase()
            if (userChoice === "S" || userChoice === "G" || userChoice === "W") {
                return userChoice
            } else {
                alert("Invalid Input")
            }
        }
    }
}


let play = true;

while(play) {
    let rounds = 10;
    let userScore = 0;
    let compScore = 0;
    let choice;
    let user;
    let c;
    do {  
        c = ComputerChoice()
        const choices = ["S", "G", "W"]
        choice = choices[c]
    
        user = UserChoice()
        if (user === false) {
            break
        }
        alert(user + " vs " + choice)
        if (user === choice) {
            alert(`Draw \nYour Score: ${userScore} \nComputer Score: ${compScore}`)
            rounds--
            
        } else if (user === "S" && choice === "W" || user === "G" && choice === "S" || user === "W" && choice === "G") {
            userScore++
            alert(`You Won \nYour Score: ${userScore} \nComputer Score: ${compScore} `)
            rounds--
        } else {
            compScore++
            alert(`You Lost \nYour Score: ${userScore} \nComputer Score: ${compScore}`)
            rounds--
        }
        
        a--
    } while (rounds !== 0)
    
    alert("Your Score is " + userScore + "\nComputer Score is " + compScore)
    alert(userScore === compScore ? "Draw" : userScore > compScore ? "You Won" : "You Lost")
    play = confirm("Do you want to play again?")
    alert("Thanks for playing")
}
