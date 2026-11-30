/**
 * Hangman 
 * Clara Fioramore
 * 
 * A hangman game to have fun when bored in meetings, class, or anything else :)
 * 
 * Controls: 
 * A-Z on keyboard to guess letters for the game
 * 1,2,3 on Keyboard to change difficulties
 */

"use strict";
let bg;
let myFont;
let randomWord;
let theWord;
let allLimbs = 6;
let noLimbs = allLimbs;
// let pressedLetters = "______";
let pressedLetters = [];

let poles = [
    {
        //bottom line of our pole
        x1: 15,
        y1: 580,
        x2: 180,
        y2: 580,
        size: 10,
        colour: "#000000",
    },
    {
        //vertical line in the middle
        x1: 100,
        y1: 580,
        x2: 100,
        y2: 225,
        size: 9,
        colour: "#000000",
    },
    {
        //top line attaching vertical line with the small vertical line further right
        x1: 100,
        y1: 225,
        x2: 250,
        y2: 200,
        size: 9,
        colour: "#000000",
    },
    {
        // smaller line further right that attaches our hangman
        x1: 250,
        y1: 200,
        x2: 250,
        y2: 250,
        size: 9,
        colour: "#000000",
    }
];

function preload() {
    // bg = loadImage('/assets/paperBackground.jpg');
    // bg = loadImage('final-prototype/assets/paperBackground.jpg');
    // bg = loadImage(c:\Users\clara\OneDrive\Documents\GitHub\cart253\final-prototype\assets\paperBackground.jpg);

}

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    bg = await loadImage('assets/paperBackground.jpg');
    myFont = await loadFont('assets/PressStart2P-Regular.ttf')
    // bg = loadImage('final-prototype/assets/paperBackground.jpg');

    createCanvas(900, 600);
    textFont('Berlin Sans Fb')
    newEasyGame();
    // newMediumGame();
    newHardGame();
}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(bg);
    push();
    textSize(70)
    textStyle(BOLD)
    fill("#5eff86")
    textFont('Courier New')
    text('Hangman game', 352, 172)
    textSize(70)
    textStyle(BOLD)
    fill("#ff5de9")
    textFont('Courier New')
    text('Hangman game', 350, 170)
    pop();
    drawInstructions();

    for (let lines of poles) {
        drawHangmanPole(lines);
    }


    push();
    textSize(50)
    text(theWord.join(' '), 400, 480)
    textSize(50)
    text(`${pressedLetters.join(',  ')}`, 350, 550);
    pop();

    drawHangman();


    if (noLimbs == 0 || theWord.indexOf(' _ ') == -1) {
        endGame();
    }

};
function drawInstructions() {
    push()
    textSize(20)
    textFont(myFont)
    fill("#c531ff")
    text('press[1] for EASY GAME', 20, 30)
    text('press[2] for MEDIUM GAME', 20, 55)
    text('press[3] for HARD GAME', 20, 80)
    fill("#18b6ff")
    text('press[1] for EASY GAME', 22, 32)
    text('press[2] for MEDIUM GAME', 22, 57)
    text('press[3] for HARD GAME', 22, 82)



    pop()
}

function newEasyGame() {
    // let words = ["piano", "store", "water", "ideas", "mario", "boo", "headphones", "sandstone"]
    let words = ['balloon', 'banana', 'bear', 'boat', 'boots', 'brother', 'butter', 'carrot', 'cheese', 'coat', 'cookie', 'door', 'grass', 'horse', 'house', 'kite', 'easy', 'kitten', 'lion', 'moon', 'mouse', 'orange', 'potato', 'present', 'rabbit', 'rain', 'robot', 'sand', 'sheep', ' shirt', 'shoes', 'sister', 'snake', 'soap', 'star', 'story', 'sweets', 'teacher', 'tiger', 'train', 'tree', 'water']

    // choose a word on random and splice it up already
    randomWord = random(words).split('');
    //the word chosen is getting taken and depending on its length, theres _ getting drawn where the letters will appear
    theWord = Array(randomWord.length).fill(' _ ');
    console.log(theWord)


    noLimbs = allLimbs;

    pressedLetters = [];
}
function newMediumGame() {
    // let words = ["piano", "store", "water", "ideas", "mario", "boo", "headphones", "sandstone"]
    let words = ['donkey', 'hardware', 'xerox', 'transistor', 'computer', 'desktop',
        'engineering', 'hangman', 'circuit', 'imagination', 'robot', 'memory', 'power',
        'submarine', 'chess', 'resistance', 'matrix', 'function', 'laser', 'mechanism',
        'bodyguard', 'titanic', 'global', 'ozone', 'bridge', 'technology', 'spider',
        'pyramid', 'sphere', 'member', 'warning', 'yourself', 'screen', 'language',
        'system', 'internet', 'parameter', 'traffic', 'network', 'filter', 'nucleus',
        'automatic', 'microphone', 'cassette', 'operation', 'country', 'beautiful',
        'picture', 'teacher', 'superman', 'undertaker', 'alarm', 'process', 'keyboard',
        'electron', 'certificate', 'grandfather', 'landmark', 'relativity', 'eraser',
        'design', 'football', 'human', 'musician', 'egyptian', 'elephant', 'queen',
        'message', 'wallpaper', 'nationality', 'answer', 'wrong', 'statement', 'forest',
        'puzzle', 'voltage', 'current', 'mathematics', 'wisdom', 'dream', 'supermarket',
        'database', 'collection', 'barrier', 'project']

    // choose a word on random and splice it up already
    randomWord = random(words).split('');
    //the word chosen is getting taken and depending on its length, theres _ getting drawn where the letters will appear
    theWord = Array(randomWord.length).fill(' _ ');
    console.log(theWord)


    noLimbs = allLimbs;

    pressedLetters = [];
}
function newHardGame() {
    // let words = ["piano", "store", "water", "ideas", "mario", "boo", "headphones", "sandstone"]
    let words = ['abruptly', 'absurd', 'abyss', 'affix', 'askew', 'avenue', 'awkward', 'axiom', 'azure', 'bagpipes', 'bandwagon', 'banjo', 'bayou', 'beekeeper', 'bikini', 'blitz', 'blizzard', 'boggle', 'bookworm', 'boxcar', 'boxful', 'buckaroo', 'buffalo', 'buffoon', 'buxom', 'buzzard', 'buzzing', 'buzzwords', 'caliph', 'cobweb', 'cockiness', 'croquet', 'crypt', 'curacao', 'cycle', 'daiquiri', 'dirndl', 'disavow', 'dizzying', 'duplex', 'dwarves', 'embezzle', 'equip', 'espionage', 'euouae', 'exodus', 'faking', 'fishhook', 'fixable', 'fjord', 'flapjack', 'flopping', 'fluffiness', 'flyby', 'foxglove', 'frazzled', 'frizzled', 'fuchsia', 'funny', 'gabby', 'galaxy', 'galvanize', 'gazebo', 'giaour', 'gizmo', 'glowworm', 'glyph', 'gnarly', 'gnostic', 'gossip', 'grogginess', 'haiku', 'haphazard', 'hyphen', 'iatrogenic', 'icebox', 'injury', 'ivory', 'ivy', 'jackpot', 'jaundice', 'jawbreaker', 'jaywalk', 'jazziest', 'jazzy', 'jelly', 'jigsaw', 'jinx', 'jiujitsu', 'jockey', 'jogging', 'joking', 'jovial', 'joyful', 'juicy', 'jukebox', 'jumbo', 'kayak', 'kazoo', 'keyhole', 'khaki', 'kilobyte', 'kiosk', 'kitsch', 'kiwifruit', 'klutz', 'knapsack', 'larynx', 'lengths', 'lucky', 'luxury', 'lymph', 'marquis', 'matrix', 'megahertz', 'microwave', 'mnemonic', 'mystify', 'naphtha', 'nightclub', 'nowadays', 'numbskull', 'nymph', 'onyx', 'ovary', 'oxidize', 'oxygen', 'pajama', 'peekaboo', 'phlegm', 'pixel', 'pizazz', 'pneumonia', 'polka', 'pshaw', 'psyche', 'puppy', 'puzzling', 'quartz', 'queue', 'quips', 'quixotic', 'quiz', 'quizzes', 'quorum', 'razzmatazz', 'rhubarb', 'rhythm', 'rickshaw', 'schnapps', 'scratch', 'shiv', 'snazzy', 'sphinx', 'spritz', 'squawk', 'staff', 'strength', 'strengths', 'stretch', 'stronghold', 'stymied']

    // choose a word on random and splice it up already
    randomWord = random(words).split('');
    //the word chosen is getting taken and depending on its length, theres _ getting drawn where the letters will appear
    theWord = Array(randomWord.length).fill('_');
    console.log(theWord)


    noLimbs = allLimbs;

    pressedLetters = [];
}

function drawHangmanPole(lines) {
    push();
    stroke(lines.colour);
    strokeWeight(lines.size)
    line(lines.x1, lines.y1, lines.x2, lines.y2);
    pop();
}

function checkGuessedWord(letter) {
    pressedLetters.push(letter)

    let correctGuess = false;
    for (let i = 0; i < randomWord.length; i++) {
        if (randomWord[i] == letter) {
            theWord[i] = letter;
            correctGuess = true;
        }
    }
    if (!correctGuess) {
        noLimbs--;
    }
}

function keyPressed(event) {
    if (event.keyCode === 49) {
        newEasyGame();
    }
    else if (event.keyCode === 50) {
        newMediumGame();
    }
    else if (event.keyCode === 51) {
        newHardGame();
    }
    else if (event.keyCode >= 65 && event.keyCode <= 90 && !pressedLetters.includes(key)) {
        checkGuessedWord(key);
    }
}


function endGame() {
    if (theWord.indexOf(' _ ') === -1) {
        push();
        fill("#981aff")
        textSize(50)
        text("Yay! You won :)", 400, 300)
        pop();
    }
    else {
        push();
        textSize(40)
        fill("#ff9b19")
        text("You lost... better luck next time! \nThe word was " + randomWord.join(''), 350, 300)
        pop();
    }
}

function drawHangman() {
    //this draws the head when one wrong
    if (noLimbs < allLimbs) {
        fill("#000000")
        ellipse(250, 280, 100)
    }
    //this draws the torso
    if (noLimbs + 1 < allLimbs) {
        push();
        stroke("#000000")
        strokeWeight(9)
        line(250, 330, 250, 450)
        pop();
    }
    //right arm
    if (noLimbs + 2 < allLimbs) {
        push();
        stroke("#000000")
        strokeWeight(9)
        line(250, 350, 320, 320)
        pop();
    }
    //left arm
    if (noLimbs + 3 < allLimbs) {
        push();
        stroke("#000000")
        strokeWeight(9)
        line(250, 350, 180, 320)
        pop();
    }
    // //left leg
    if (noLimbs + 4 < allLimbs) {
        push();
        stroke("#000000")
        strokeWeight(9)
        line(250, 450, 180, 480)
        pop();
    }
    //right leg
    if (noLimbs + 5 < allLimbs) {
        push();
        stroke("#000000")
        strokeWeight(9)
        line(250, 450, 320, 480)
        pop();
    }
}