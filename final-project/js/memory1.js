/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

const speech =[
    "oh...well.",
    "this is unexpected.",
    "I don't get visitor often let alone someone who has the ability to creep into my memories...",
    "well, i guess that i can count this as an entertainement of some sort.",
    "so let's start shall we?",
    "i was born in a family of successful painters.",
    "My mom was a well known artist in the scene, and my dad was her manager.",
    "Wow mom, you drew this?",
    "That i did. do you think it's pretty?",
    "very!",
    "Awww, well i am sure that you'll be able to make things like this in the future, all you need is practice and patience",
    "my mother was always supportive, she was the light of my world.",
    "She would always be the one to encourage me and push me to keep going forward, and for that, i am thankful."

];

let speechIndex = 0;

let box = {
  x: 50,
  y: 300,
  width: 300,
  height: 80,
  padding: 20,
  fontSize: 18
};

/**
 * sets up canvas
*/
async function setup() {
    createCanvas(1080, 1080);
    background(0)
}


function draw(){

}

function showDialogue() {
  push();
  fill(255);
  textSize(18);
  text(speech[speechIndex], box.x + box.padding, box.y + box.padding, box.width - 2 * box.padding, box.height - 2 * box.padding);
  pop();
}

