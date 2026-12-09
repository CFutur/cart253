/**
 * Hangman 
 * Clara Fioramore
 * 
 * A hangman game to have fun when bored in meetings, class, or anything else :)
 * 
 * Controls: 
 * A-Z on keyboard to guess letters for the game
 * 1,2,3 on Keyboard to change difficulties
 * 
 * Uses:
 * p5.js
 * https://p5js.org
 */

"use strict";
//this gives a name to my handdrawn background, which is declared later
let bg;
//this is also a name for the google font I chose which are declared later on in my code 
let myFont;

let randomWord;
let theWord;
let allLimbs = 6;
let noLimbs = allLimbs;
//the empty array is to simply hold the letters pressed by the user, but it starts with nothing.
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

/**
 * My setup is async for the load image and font. so it obviously holds the await load image and font. Then it also creates my canvas, sets the main font for the prototype and also when someone loads up the game, it will start with the medium difficulty. 
*/
async function setup() {
    bg = await loadImage('assets/paperBackground.jpg');
    myFont = await loadFont('assets/PressStart2P-Regular.ttf')
    // bg = loadImage('final-prototype/assets/paperBackground.jpg');

    createCanvas(900, 600);
    textFont('Berlin Sans Fb')
    // newEasyGame();
    newMediumGame();
    // newHardGame();
}


/**
 * this applies my background, writes out the title of the game, draws the easy, medium, hard instructions, draws the lines of the pole of my hangman, also draws out the empty space for the pressed letters and the underscore for a random word.it also draws the hangman limbs and also draws out the reaction if the game is over, win or lose.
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
    // drawOverEasy();
    for (let lines of poles) {
        drawHangmanPole(lines);
    }


    push();
    textSize(50)
    text(theWord.join('   '), 280, 480)
    textSize(50)
    text(`${pressedLetters.join(', ')}`, 250, 550);
    pop();

    drawHangman();


    if (noLimbs == 0 || theWord.indexOf('_') == -1) {
        endGame();
    }

};
//simply draws out the easy medium and hard instructions in the top left corner. 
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
    //this is all easy random words.
    let words = ['balloon', 'banana', 'bear', 'boat', 'boots', 'brother', 'butter', 'carrot', 'cheese', 'coat', 'cookie', 'door', 'grass', 'horse', 'house', 'kite', 'easy', 'kitten', 'lion', 'moon', 'mouse', 'orange', 'potato', 'present', 'rabbit', 'rain', 'robot', 'sand', 'sheep', ' shirt', 'shoes', 'sister', 'snake', 'soap', 'star', 'story', 'sweets', 'teacher', 'tiger', 'train', 'tree', 'water']

    // choose a word on random and splice it up already
    randomWord = random(words).split('');
    //the word chosen is getting taken and depending on its length, theres _ getting drawn where the letters will appear
    theWord = Array(randomWord.length).fill('_');
    //
    noLimbs = allLimbs;

    pressedLetters = [];
}
//it does the same for medium and hard. same mechanic, just different difficulties and words. 
function newMediumGame() {
    let words = ['donkey', 'hardware', 'xerox', 'transistor', 'computer', 'desktop', 'hangman', 'circuit', 'robot', 'memory', 'power',
        'submarine', 'chess', 'resistance', 'matrix', 'function', 'laser', 'mechanism',
        'bodyguard', 'titanic', 'global', 'ozone', 'bridge', 'technology', 'spider',
        'pyramid', 'sphere', 'member', 'warning', 'yourself', 'screen', 'language',
        'system', 'internet', 'parameter', 'traffic', 'network', 'filter', 'nucleus',
        'automatic', 'cassette', 'operation', 'country', 'beautiful',
        'picture', 'teacher', 'superman', 'undertaker', 'alarm', 'process', 'keyboard',
        'electron', 'grandfather', 'landmark', 'relativity', 'eraser',
        'design', 'football', 'human', 'musician', 'egyptian', 'elephant', 'queen',
        'message', 'wallpaper', 'nationality', 'answer', 'wrong', 'statement', 'forest',
        'puzzle', 'voltage', 'current', 'wisdom', 'dream',
        'database', 'collection', 'barrier', 'project']

    // choose a word on random and splice it up already
    randomWord = random(words).split('');
    //the word chosen is getting taken and depending on its length, theres _ getting drawn where the letters will appear
    theWord = Array(randomWord.length).fill('_');
    console.log(theWord)

    //this puts the limbs to nothing on the screen
    noLimbs = allLimbs;
    //this is where the pressed letters are stored and appeared on the screen!
    pressedLetters = [];
}
function newHardGame() {
    // let words = ["piano", "store", "water", "ideas", "mario", "boo", "headphones", "sandstone"]
    let words = ['abruptly', 'absurd', 'abyss', 'affix', 'askew', 'avenue', 'awkward', 'axiom', 'azure', 'bagpipes', 'bandwagon', 'banjo', 'bayou', 'beekeeper', 'bikini', 'blitz', 'blizzard', 'boggle', 'bookworm', 'boxcar', 'boxful', 'buckaroo', 'buffalo', 'buffoon', 'buxom', 'buzzard', 'buzzing', 'buzzwords', 'caliph', 'cobweb', 'cockiness', 'croquet', 'crypt', 'curacao', 'cycle', 'daiquiri', 'dirndl', 'disavow', 'dizzying', 'duplex', 'dwarves', 'embezzle', 'equip', 'espionage', 'euouae', 'exodus', 'faking', 'fishhook', 'fixable', 'fjord', 'flapjack', 'flopping', 'fluffiness', 'flyby', 'foxglove', 'frazzled', 'frizzled', 'fuchsia', 'funny', 'gabby', 'galaxy', 'galvanize', 'gazebo', 'giaour', 'gizmo', 'glowworm', 'glyph', 'gnarly', 'gnostic', 'gossip', 'grogginess', 'haiku', 'haphazard', 'hyphen', 'iatrogenic', 'icebox', 'injury', 'ivory', 'ivy', 'jackpot', 'jaundice', 'jaywalk', 'jazziest', 'jazzy', 'jelly', 'jigsaw', 'jinx', 'jiujitsu', 'jockey', 'jogging', 'joking', 'jovial', 'joyful', 'juicy', 'jukebox', 'jumbo', 'kayak', 'kazoo', 'keyhole', 'khaki', 'kilobyte', 'kiosk', 'kitsch', 'kiwifruit', 'klutz', 'knapsack', 'larynx', 'lengths', 'lucky', 'luxury', 'lymph', 'marquis', 'matrix', 'megahertz', 'microwave', 'mnemonic', 'mystify', 'naphtha', 'nightclub', 'nowadays', 'numbskull', 'nymph', 'onyx', 'ovary', 'oxidize', 'oxygen', 'pajama', 'peekaboo', 'phlegm', 'pixel', 'pizazz', 'pneumonia', 'polka', 'pshaw', 'psyche', 'puppy', 'puzzling', 'quartz', 'queue', 'quips', 'quixotic', 'quiz', 'quizzes', 'quorum', 'rhubarb', 'rhythm', 'rickshaw', 'schnapps', 'scratch', 'shiv', 'snazzy', 'sphinx', 'spritz', 'squawk', 'staff', 'strength', 'strengths', 'stretch', 'stronghold', 'stymied']

    // choose a word on random and splice it up already
    randomWord = random(words).split('');
    //the word chosen is getting taken and depending on its length, theres _ getting drawn where the letters will appear
    theWord = Array(randomWord.length).fill('_');
    console.log(theWord)


    noLimbs = allLimbs;

    pressedLetters = [];
}
//this draws the line of the hangman pole! takes all the info in the array up top
function drawHangmanPole(lines) {
    push();
    stroke(lines.colour);
    strokeWeight(lines.size)
    line(lines.x1, lines.y1, lines.x2, lines.y2);
    pop();
}
//this function checks for the pressed letters of our keyboard.
function checkGuessedWord(letter) {
    //this pushes the letter pressed to the empty array
    pressedLetters.push(letter)
    //let the correct guess be false.
    let correctGuess = false;
    //then this for lop that checks for the random word length. 
    for (let i = 0; i < randomWord.length; i++) {
        if (randomWord[i] == letter) {
            //makes the letter in the word if it is in the word, appear if it is also pressed
            theWord[i] = letter;
            //makes corret guess true
            correctGuess = true;
        }
    }
    //if it is NOT the correct guess, then remove a limb which doesnt make sense since we technically draw one more limb but i wrote my code in a way where this works... and didnt change it.
    if (!correctGuess) {
        noLimbs--;
    }
}
function keyPressed(event) {
    //49 = key with the number 1
    if (event.keyCode === 49) {
        newEasyGame();
        console.log('easy game')
    }
    //50 = 2
    else if (event.keyCode === 50) {
        newMediumGame();
        console.log('medium game')

    }
    // 51 = 3
    else if (event.keyCode === 51) {
        newHardGame();
        console.log('hard game')

    }
    // 65 = a and 90 = z, so this keeps the player from only being able to press a-z AND also doesnt allow the player to press the same letter twice. like obviously you can press it, but the game wont count it.
    else if (event.keyCode >= 65 && event.keyCode <= 90 && !pressedLetters.includes(key)) {
        checkGuessedWord(key);
    }
}

//this is the end game function and reads the winning message or losing message.
function endGame() {
    //if the word has -1 of the underscore aka has no underscore and theyre all filled with letters, then you win!
    if (theWord.indexOf('_') === -1) {
        push();
        fill("#981aff")
        textSize(50)
        text("Yay! You won :)", 400, 300)
        pop();
    }
    //if not, you lose.
    else {
        push();
        textSize(40)
        fill("#ff9b19")
        text("You lost... better luck next time! \nThe word was " + randomWord.join(''), 350, 300)
        pop();
    }
}
//this is where the hangman gets drawn limb by limb
function drawHangman() {
    //this draws the head when one wrong
    if (noLimbs < allLimbs) {
        fill("#000000")
        ellipse(250, 280, 100)
    }
    //this draws the torso if last number of wrong + 1 so two. so if two is smaller than 6, draw. and then same for the rest of them.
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
        line(250, 350, 180, 390)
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
        line(250, 450, 260, 500)
        pop();
    }
}