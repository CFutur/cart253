
/**
 * Hangman game
 * Clara Fioramore
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 * 
 * help from hangman by tt2273 on P5JS
 * https://editor.p5js.org/tt2273/sketches/CHaaGPg8u
 */

"use strict";
let stupidArray = [false, false, false, false, false, false]
// (this is the correct line of code)
let stringOfLettersFill = "abcdefghijklmnopqrstuvwxyz";
// let stringOfLetters = "__________________________";
let stringOfLetters = "                          ";

let theWord = "_____";
// let theWord = "     ";
let word;
// A global variable to store our fortune in
let threeLetterWord;
const fiveRandomWords = ["piano", "store", "water", "ideas", "mario"]
// const fiveRandomWords = ["piano", "store", "water", "ideas", "mario", "boo", "headphones"]
let randomWord;
let limb = 0;
let poles = [
    {
        x1: 50,
        y1: 580,
        x2: 300,
        y2: 580,
        size: 10,
        colour: "#000000",
    },
    {
        x1: 150,
        y1: 580,
        x2: 150,
        y2: 225,
        size: 9,
        colour: "#000000",
    },
    {
        x1: 150,
        y1: 225,
        x2: 300,
        y2: 200,
        size: 9,
        colour: "#000000",
    },
    {
        x1: 300,
        y1: 200,
        x2: 300,
        y2: 250,
        size: 9,
        colour: "#000000",
    }
];


let bonhomme = [
    { //Head
        x: 300,
        y: 280,
        size: 50,
        colour: "#000000",
        // x1: 300,
        // y1: 330,
        // x2: 300,
        // y2: 450,
        // size: 9,
        // colour: "#000000"
    },
    { //torso
        x1: 300,
        y1: 330,
        x2: 300,
        y2: 450,
        size: 9,
        colour: "#000000",
    },
    { // left arm
        x1: 300,
        y1: 350,
        x2: 250,
        y2: 320,
        size: 9,
        colour: "#000000",
    },
    { //right arm
        x1: 300,
        y1: 350,
        x2: 350,
        y2: 320,
        size: 9,
        colour: "#000000",
    },
    { // left leg
        x1: 300,
        y1: 450,
        x2: 250,
        y2: 500,
        size: 9,
        colour: "#000000",
    },
    { // right leg
        x1: 300,
        y1: 450,
        x2: 350,
        y2: 500,
        size: 9,
        colour: "#000000",
    }
];



async function preload() {

}
/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    createCanvas(900, 600);
    background("#acced4")



    let fiveRandomWords = ["piano", "store", "water", "ideas", "mario"]


    randomWord = random(fiveRandomWords)
    console.log(randomWord)

    console.log(randomWord)

    push();
    textSize(25);

    pop();

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    // clear();
    background("#b8edf7")
    push();
    textSize(50)
    textStyle(BOLD)
    fill("#f6f885")
    textFont('Courier New')
    text('Hangman game', 502, 102)
    textSize(50)
    textStyle(BOLD)
    fill("#496399")
    textFont('Courier New')
    text('Hangman game', 500, 100)
    pop();
    push();
    textSize(25)
    text(theWord, 400, 450, 100, 100)
    pop();
    for (let lines of poles) {
        drawHangmanPole(lines);
    }
    push();
    textSize(35)
    fill("#21386b")
    textFont('Berlin Sans Fb')
    text(stringOfLetters, 400, 550)
    pop();


    for (let y = 0; y < 6; y++) {
        if (stupidArray[y] == true) {
            drawHangman(bonhomme[y]);
        }
    }
    if (limb == 6) { text("Game Over"); }
}
function drawHangmanPole(lines) {
    push();
    stroke(lines.colour);
    strokeWeight(lines.size)
    line(lines.x1, lines.y1, lines.x2, lines.y2);
    pop();
}


function drawHangman(bodyPart) {
    push();
    stroke(bodyPart.colour);
    strokeWeight(bodyPart.size)
    line(bodyPart.x1, bodyPart.y1, bodyPart.x2, bodyPart.y2);
    ellipse(bodyPart.x, bodyPart.y, bodyPart.size)
    fill(bodyPart.colour);
    pop();
}

function keyPressed() {
    if (keyCode < 65 || keyCode > 90) {
        console.log(keyCode)
        return
    };
    //these lets us split our strings to remove or add individual letters in our game
    let chosenLetter = stringOfLettersFill.split('');
    let chosenLetterPlacement = stringOfLetters.split('');

    //this one loops the 26 letter of our string
    for (let y = 0; y < (chosenLetter.length); y++) {
        console.log("Alphabetical");
        //if a key is pressed, the letter pressed in the string of letters gets replaced by a "_"
        if (key == chosenLetter[y]) {
            console.log("underscore");
            // console.log(chosenWord);
            // (this is the correct line of code)
            // chosenLetter[y] = "_";
            chosenLetterPlacement[y] = key;
            // console.log(chosenWord);
            stringOfLetters = chosenLetterPlacement.join('');
        }
    }

    let underscore = theWord.split('');
    // this for loop lets my code write on the underscore the letter if it was guessed correctly
    for (let z = 0; z < (underscore.length); z++) {
        if (key == randomWord[z]) {
            // console.log(underscore);
            underscore[z] = key;
            // console.log(underscore);
            theWord = underscore.join('');
            console.log("writtenWord");
        }

    }

    let falseGuess = false;

    console.log(randomWord);
    // console.log(randomWord);

    for (let x = 0; x < (randomWord.length); x++) {
        console.log("for");
        if (key == randomWord[x]) {
            console.log("true");
            zozo = true
        }

    }


    if (!falseGuess) {
        console.log("ooga booga");
        drawHangman(bonhomme[limb])
        stupidArray[limb] = true;
        limb++;
    }
}

