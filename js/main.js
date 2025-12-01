let letters = "abcdefghijklmnopqrstuvwxyz";
let lettersArr = Array.from(letters);

//leetrs div
let lettersContainer = document.querySelector(".letters");

//Generate Letters
lettersArr.forEach((letter) => {
  let span = document.createElement("span");
  // create letter text Node
  let theLetter = document.createTextNode(letter);

  span.appendChild(theLetter);
  span.classList.add("letter-box");

  lettersContainer.appendChild(span);
});

//object of words

const words = {
  programming: [
    "php",
    "javascript",
    "go",
    "scala",
    "fortran",
    "r",
    "mysql",
    "python",
  ],
  movies: [
    "prestige",
    "Inception",
    "Parasite",
    "Interstellar",
    "Whiplash",
    "Memento",
    "Coco",
    "Up",
  ],
  people: [
    "Ebrahim hamza",
    "Aml medhat",
    "Omar Hamza",
    "Tarek",
    "Ahmed",
    "Sayed",
  ],
  contries: ["Syria", "Palestine", "Yamen", "Bahrainn", "Qatar", "Italy"],
};

//Get RandomProprty

let allKeys = Object.keys(words);
let randomPropertyNumber = Math.floor(Math.random() * allKeys.length);
let randomPropertyName = allKeys[randomPropertyNumber];

let randomPropertyValue = words[randomPropertyName];

let randomValueNumber = Math.floor(Math.random() * randomPropertyValue.length);
let randomValueValue = randomPropertyValue[randomValueNumber];

// add th randomPropertyValue to the div value to help the user to check the word

document.querySelector(".values").innerHTML =  randomPropertyValue.join("--");

//set category info
document.querySelector(".category span").innerHTML =
  randomPropertyName + " " + randomValueValue;

// select letters Guess elemnt
let lettersguessContainer = document.querySelector(".letters-guess");

//convert the choosen  word to array
let lettersAndSpaces = Array.from(randomValueValue);

//create spans depends on words
lettersAndSpaces.forEach((letter) => {
  //Create empty Sapn
  let span = document.createElement("span");

  //add class to the letter if the letter is space

  if (letter == " ") {
    span.classList.add("has-space");
  }
  //append span to the guess container

  lettersguessContainer.appendChild(span);
});

//select all spans in lettersGuess Conatiner
let allSpansInLetterCon = document.querySelectorAll(".letters-guess span");

//set wrongAttemped
let wrongAtt = 0;
let theDraw = document.querySelector(".hangman-draw")

/// Handel Clicking on Letters
document.addEventListener("click", (e) => {
  //set the statues
  let theStatus = false;
  if (e.target.className == "letter-box") {
    e.target.classList.add("clicked");

    //get letter clicked
    let letterClicked = e.target.innerHTML.toLowerCase();
    //

    lettersAndSpaces.forEach((wordLetter, wordindex) => {
      if (letterClicked == wordLetter.toLowerCase()) {
        theStatus = true;

        allSpansInLetterCon.forEach((span, spanindex) => {
          if (wordindex == spanindex) {
            span.innerHTML = letterClicked;
          }
        });
      }
    });

    //outside Loop if letter is wrong
    if(theStatus !== true){
        wrongAtt++;
         theDraw.classList.add(`wrong-${wrongAtt}`);

         document.getElementById("fail").play();
        if(theDraw.classList.contains("wrong-9")){
            document.getElementById("game-over").play();
          endGame();
          lettersContainer.classList.add("finished")

        }

    }else{
        document.getElementById("success").play();
    }


  }
});

//end game
function endGame() {
    let div = document.createElement('div');
    let text = document.createTextNode(`game over the word is ${randomValueValue}`);
    div.appendChild(text);
    div.className = "pop-up";
    document.body.appendChild(div);

    
}
//func Hint
