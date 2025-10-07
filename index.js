const crashSound = new Audio('sounds/crash.mp3');
const kickSound = new Audio('sounds/kick-bass.mp3');
const snareSound = new Audio('sounds/snare.mp3');
const tom1Sound = new Audio('Sounds/tom-1.mp3');
const tom2Sound = new Audio('Sounds/tom-2.mp3');
const tom3Sound = new Audio('Sounds/tom-3.mp3');
const tom4Sound = new Audio('Sounds/tom-4.mp3');

for(var i = 0; i<document.querySelectorAll(".drum").length; i++){

document.querySelectorAll(".drum")[i].addEventListener("click",function(){
    var buttonInnerHtml = this.innerHTML;
    makeSound(buttonInnerHtml);
});
}

document.addEventListener("keypress", function(event){
    makeSound(event.key);
});

function makeSound(key){
    switch (key) {
        case 'w':
            kickSound.play()
            break;
        case 'a':
            tom1Sound.play()
            break;
        case 's':
            tom3Sound.play()
            break;
        case 'd':
            tom2Sound.play()
            break;
        case 'j':
            crashSound.play()
            break;
        case 'k':
            tom4Sound.play()
            break;
        case 'l':
            snareSound.play()
            break;
        
        default:
            break;
    }
}

// function crash(){
//     crashSound.play();
// }
// function kick(){
//     kickSound.play();
// }
// function snare(){
//     snareSound.play();
// }