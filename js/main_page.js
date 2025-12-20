const words = ["Minecraft Adddons", "Minecraft Resource Packs", "Mc developer tools"];
let wordIndex = 0;
let charIndex = 0;
const speed = 100;
const eraseSpeed = 50;
const delayBetweenWords = 1500;

const targetElement = document.querySelector(".typewriter-text");

function open_sidebar() {
    console.log("sidebar - open")
}

function type() {
    const currentWord = words[wordIndex];
    if (charIndex < currentWord.length) {
        targetElement.textContent += currentWord.charAt(charIndex);
        charIndex++;
        setTimeout(type, speed);
    } else {
        setTimeout(erase, delayBetweenWords);
    }
}

function erase() {
    const currentWord = words[wordIndex];
    if (charIndex > 0) {
        targetElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, eraseSpeed);
    } else {
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, speed);
    }
}

document.addEventListener('DOMContentLoaded', (event) => {
    type();
});

function open_sidebar() {
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'flex'
}
function close_sidebar() {
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'none'
}