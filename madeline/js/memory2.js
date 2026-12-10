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
    { text: "This place used to be the workshop that my mother used for all her creations."},
    { text: "Fortunately, she bought a studio somewhere close to our home which meant that i had this whole place for myself."},
    { text: "At first, it was quite complicated, since i wasn't used to the professional workflow,"},
    { text: "but the more i painted the more i got used to the new equipement."},
    { text: "i would be lying if i said that i didn't miss my sketchbooks."},
    { text: "would you look at that!", italic : true},
    { text: "Oh, you're back already?", italic : true},
    { text: "what? do you not want to see your mother?", italic : true},
    { text: "O-of course not? why would you think that?", italic : true},
    { text: "i'm just kidding. hehe", italic : true},
    { text: "me and my mother had a great relationship, but i would be lying if i said that i didn't ask for more...attention."},
    { text: "She was a busy women, sometimes i wouldn't see her for days because of work, she would always call me to check in tho, and that meant alot to me."},
    { text: "I was worried about her health tho, i mean yeah she loved what she was doing but love and passion aren't enough to dodge health problems."},
    { text: "but overall, my mother loved me and that's what matters the most."},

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

//draws the background and calls the dialogue function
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
        window.location.href = "hallwaydoor.html";
    }
}