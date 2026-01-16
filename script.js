    let guessnum=document.getElementById("guessnum")
    let result=document.getElementById("result")
    let randomnum= Math.floor(Math.random()*100)+1
    let points=document.getElementById("score")
    let score=10
    points.textContent="Score:"+ score
    function check()
    {
    let enterednum= Number(guessnum.value)
      if (randomnum==enterednum){
        result.textContent="You win! Great guess"
        alert("YOU WON!!!")
      }
     else{
        score=score-1
        points.textContent="Score:"+ score
           if (score === 0) {
                result.textContent = "Game Over!"
            }
      else{  
        result.textContent="Oops! Try again"
      }
     }
    }
