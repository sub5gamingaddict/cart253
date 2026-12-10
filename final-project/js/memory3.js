/**
 * Madeline
 * Wassim Naim
 * 
 * Uncover the house's secret.
 */

"use strict";

//array containing all the text
//texts that have "italic : true, are italic (which is kind of obvious."
const speeches =[
    { text: "this is my room."},
    { text: "pretty cute isn't it?"},
    { text: "looking back at it makes me miss the good days, a sense of nostalgia you may say. the best ideas of mine came from this place."},
    { text: "me sitting down on the bed, eyes up on the ceiling, in deafening silence."},
    { text: "but happy memories aren't the only ones that are linked to this place, there are some...unpleasant ones."},
    { text: "madeline, can I come in?", italic : true},
    { text: "i'm worried about you.", italic : true},
    { text: "...", italic : true},
    { text: "as you can see...I wasn't in the best mental state."},
    { text: "I tried so hard to win in a competition, I practiced day in night to improve but I lost at the end."},
    { text: "Listen...Sometimes, things don't go as expected, and that's alright.", italic : true},
    { text: "You're trying your best and that's what matters the most.", italic : true},
    { text: "...", italic : true},
    { text: "Sweetie you-", italic: true},
    { text: "I still remember this scene quite well, after hearing what mom said."},
    { text:"It felt like the chains wrapping around my heart were broken. And when she opened the door..."},
    { text:"I ran to her arms."},
    { text:"That...was quite the moment i'll tell you that much."},
    { text:"alright...I think that this is all."},
    { text:"Quite the story isn't it?"},
    { text:"STAY..."},
    { text:"...oh, you think it was short?"},
    { text:"LIES"},
    { text:"well I mean, my life wasn't that interesting."},
    { text:"OPEN THE DOOR"},
    { text:"Sorry if I disappointed you"},
    { text:"REVEAL THE TRUTH"},
];

//what part of the speech is displayed
let speechIndex = 0;

//variable containing all the info of the dialog box
let box = {
  x: 2,
  y: 800,
  width: 1079,
  height: 300,
  padding: 20,
  fontSize: 40
};

//creates canvas
function setup() {
    createCanvas(1080, 1080);
}


function draw(){
    background(0);
    Dialogue();

}

function Dialogue() {
//draws the dialogue box
   push();
  fill(0);
  stroke(255);
  strokeWeight(7);
  rect(box.x, box.y, box.width, box.height);
  pop();

  let speech = speeches[speechIndex];

  //draws the dialog
  push();
  fill(255);
  textSize(40);

  //if the speech is italic, then display it as such.
  if (speech.italic) {
    textStyle (ITALIC);
}

//if the speech is not italic, then display it as normal.
else {
    textStyle (NORMAL);
}
  text(speech.text, box.x + box.padding, box.y + box.padding, box.width - 2 * box.padding, box.height - 2 * box.padding);
  pop();
}

function mousePressed() {
    //if we're not at the end of the dialogue, pressing the mouse advances you to the next line.
    if (speechIndex < speeches.length - 1) {
        speechIndex++;
    }
    //if we are at the end of the dialogue, pressing the mouse redirects to a new scene
     else {
        window.location.href = "theend.html";
    }
}