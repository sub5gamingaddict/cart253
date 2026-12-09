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
  x: 2,
  y: 800,
  width: 1079,
  height: 300,
  padding: 20,
  fontSize: 40
};

let speed = 20;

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

function typewriter() {
      if (i < txt.length) {
    document.getElementById("txt").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}