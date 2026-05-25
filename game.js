var userClickedPattern=[];
var gamePattern=[];
var buttonColours=["red", "blue", "green", "yellow"]; 
var started = false;
var level=0;
var highScore=0;
var mode="single"; //single, reverse
var reverseMode=false;

if (localStorage.getItem("highScore")){
    highScore=localStorage.getItem("highScore");
}

$("#single-mode").click(function(){
    mode="single";
    startGame();
});


$("#reverse-mode").click(function(){
    mode="reverse";
    reverseMode=true;
    $("#level-title").text("Reverse Mode Selected");
    startGame();
});


function nextSequence(){
    userClickedPattern = [];
    level++;
    if (level>highScore){
            highScore=level;
            localStorage.setItem("highScore", highScore);
    }
    if (mode === "reverse") {
    $("#level-title").text(
        "REVERSE MODE | Level " + level + " | High Score: " + highScore
    );
    } else {
        $("#level-title").text( "Level " + level + " | High Score: " + highScore);
    }
    var randomNumber= Math.floor(Math.random()*4);
    console.log(randomNumber);
    var randomChosenColour=buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    playSound(randomChosenColour);
    animatePress(randomChosenColour);
}

function startGame() {

    $("#start-screen").hide();
    userClickedPattern = [];
    gamePattern = [];
    level = 0;
    started = true;
    nextSequence();
}

$(".btn").click(function(){
    if (!started) {
        return;
    }
    var userChosenColour= $(this).attr("id");
    userClickedPattern.push(userChosenColour);
    console.log(userClickedPattern);
    playSound(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer(userClickedPattern.length-1);
})

function playSound(name){
    $("#" + name).fadeIn(100).fadeOut(100).fadeIn(100);
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

function animatePress(currentColour){
    $("#" + currentColour).addClass("pressed");
    setTimeout(function(){
        $("#" + currentColour).removeClass("pressed");
    }, 100);
}


// $(document).keydown(function() {
//   if (started===false){
//     $("#level-title").text("Choose a mode to start");
//   }
// });

function checkAnswer(currentIndex){

     var correctIndex = reverseMode
    ? gamePattern.length - 1 - currentIndex
    : currentIndex;

    if (gamePattern[correctIndex] === userClickedPattern[currentIndex]) {
        
      console.log("success");
      if (userClickedPattern.length === gamePattern.length){

        setTimeout(function () {
          nextSequence();
        }, 1000);

      }

    } else {
      console.log("wrong");
      playSound("wrong");

      $("body").addClass("game-over");
      setTimeout(function () {
        $("body").removeClass("game-over");
      }, 200);

       $("#level-title").text("Game Over, Press Any Key to Restart");
       startOver();
    }

   
}

function startOver() {
    level = 0;
    gamePattern = [];
    userClickedPattern = [];
    started = false;
    reverseMode = false;
    mode = "single";
    $("#level-title").text("Press A Key to Start");
    $("#start-screen").show();
}

