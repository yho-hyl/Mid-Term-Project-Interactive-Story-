const questions = [

{
    image: "images/G-Major.jpg",
    text: "This is __ Major",
    choices: [
        {text: "A", next: 1},
        {text: "G", next: 2}
    ]
},

{
    image: "images/C-Major.png",
    text: "This is __ Major.",
    choices: [
        {text: "C", next: 3},
        {text: "B", next: 0}
    ]
},

{
    image: "images/C-Major.png",
    text: "This is __ Minor.",
    choices: [
        {text: "A", next: 0},
        {text: "B", next: 0}
    ]
},

{
    image: "images/A major.png",
    text: "This is __ _____.",
    choices: [
        {text: "A Major", next: 1},
        {text: "A Minor", next: 1}
    ]
}

];



function displayNode(index) {

    const node = questions[index];

    const imageElement = document.getElementById("questionImage");
    const textElement = document.getElementById("paragraph1");
    const op1 = document.getElementById("option1");
    const op2 = document.getElementById("option1");

    imageElement.src = node.image;
    textElement.innerText = node.text;

    choicesContainer.innerHTML = "";

    if (node.choices.length === 0) {

        textElement.textContent = "Blank";
        choicesContainer.appendChild(message);
    
    } else {
        op1.onclick = function () {
            displayNode(choice.next);
        }
        op2.onclick = function() {
            displayNode(choice.next);
        }
    }
}


displayNode(0);