/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

const speech =[
    "this is my room.",
    "pretty cute isn't it?",
    "looking back at it makes me miss the good days, a sense of nostalgia you may say. the best ideas of mine came from this place.",
    "me sitting down on the bed, eyes up on the ceiling, in deafening silence.",
    "but happy memories aren't the only ones that are linked to this place, there are some...unpleasant ones.",
    "madeline, can I come in?",
    "i'm worried about you.",
    "...",
    "as you can see...I wasn't in the best mental state.",
    "I tried so hard to win in a competition, I practiced day in night to improve but I lost at the end.",
    "Listen...Sometimes, things don't go as expected, and that's alright.",
    "You're trying your best and that's what matters the most.",
    "...",
    "Sweetie you-",
    "I still remember this scene quite well, after hearing what mom said.",
    "It felt like the chains wrapping around my heart were broken. And when she opened the door...",
    "I ran to her arms.",
    "That...was quite the moment i'll tell you that much.",
    "alright...I think that this is all.",
    "Quite the story isn't it?",
    "STAY...",
    "...oh, you think it was short?",
    "LIES",
    "well I mean, my life wasn't that interesting.",
    "OPEN THE DOOR",
    "Sorry if I disappointed you",
    "REVEAL THE TRUTH",
];


let speechIndex = 0;

let box = {
  x: 2,
  y: 800,
  width: 1079,
  height: 300,
  padding: 20,
  fontSize: 40
};

/**
 * sets up canvas
*/
function setup() {
    createCanvas(1080, 1080);
}


function draw(){
    background(0);
    Dialogue();

}

function Dialogue() {
   push();
  fill(0);
  stroke(255);
  strokeWeight(7);
  rect(box.x, box.y, box.width, box.height);
  pop();

  push();
  fill(255);
  textSize(40);
  text(speech[speechIndex], box.x + box.padding, box.y + box.padding, box.width - 2 * box.padding, box.height - 2 * box.padding);
  pop();
}

function mousePressed() {
    if (speechIndex < speech.length - 1) {
        speechIndex++;
    }
}