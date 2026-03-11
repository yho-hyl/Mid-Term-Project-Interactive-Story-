const scaleQuestions = [
    
//Q0
{
    image: "images/Scales/G-Major.png",
    text: "This is: __ Major",
    choices: [
        {text: "A", next: 1},
        {text: "G", next: 1} //correct
    ]
},
//Q1
{
    image: "images/Scales/C-Major.png",
    text: "This is: __ Major.",
    choices: [
        {text: "C", next: 2}, //correct
        {text: "B", next: 2}
    ]
},
//Q2
{
    image: "images/Scales/C-Major.png",
    text: "This is: __ Minor.",
    choices: [
        {text: "A", next: 3},  //correct
        {text: "B", next: 3}
    ]
},
//Q3
{
    image: "images/Scales/A-major.png",
    text: "This is: __ _____.",
    choices: [
        {text: "A Minor", next: 4}, 
        {text: "A Major", next: 4} //correct
    ]
},
//Q4
{
    image: "images/Scales/D-Major.webp",
    text: "This is: __ Major",
    choices: [
        {text: "C", next: 5}, 
        {text: "D", next: 5} //correct
    ]
},
//Q5
{
    image: "images/Scales/E-Major.webp",
    text: "This is: __ Major",
    choices: [
        {text: "C", next: 6}, 
        {text: "E", next: 6} //correct
    ]
},
//Q6
{
    image: "images/Scales/B-Major.png",
    text: "This is: __ Major",
    choices: [
        {text: "B", next: 7}, 
        {text: "E", next: 7} //correct
    ]
},
//Q7
{
    image: "images/Scales/B-Flat-Major.png",
    text: "This is: B __ Major",
    choices: [
        {text: "Flat", next: 8}, //correct
        {text: "Sharp", next: 8} 
    ]
},
//Q8
{
    image: "images/Scales/F-Sharp-Major.png",
    text: "This is: F __ Major",
    choices: [
        {text: "Flat", next: 9}, 
        {text: "Sharp", next: 9} //correct
    ]
},
//Q9
{
    image: "images/Scales/C-Major.png",
    text: "This is: A __ Major",
    choices: [
        {text: "Natural", next: 10}, //correct
        {text: "Sharp", next: 10} 
    ]
},
//Q10
{
    image: "images/Scales/F-major.png",
    text: "This is: __ Minor",
    choices: [
        {text: "D", next: 11}, //correct 
        {text: "G", next: 11} 
    ]
},
//Q11
{
    image: "images/Scales/D-Flat-Major.png",
    text: "This is: __ Flat Major",
    choices: [
        {text: "D", next: 12}, //correct 
        {text: "A", next: 12} 
    ]
},
//Q12
{
    image: "images/Scales/F-Minor-Scale.webp",
    text: "This is: __ Minor",
    choices: [
        {text: "A", next: 13},  
        {text: "F", next: 13} //correct
    ]
},
//Q13
{
    image: "images/Scales/F-Minor-Scale.webp",
    text: "This is: __ Minor",
    choices: [
        {text: "A", next: 14},  
        {text: "F", next: 14} //correct
    ]
},
];

const noteQuestions = [
//Q0
{
    image: "images/Scales/G-Major.png",
    text: "This is: __ Major",
    choices: [
        {text: "A", next: 1},
        {text: "G", next: 1}
    ]
},
];



function displayNode(index) {
    
    const node = scaleQuestions[index];

    

    const imageElement = document.getElementById("questionImage");
    const textElement = document.getElementById("paragraph1");
    const leftButton = document.getElementById("option1");
    const rightButton = document.getElementById("option2");


    imageElement.src = node.image;
    textElement.textContent = node.text;

    leftButton.innerHTML = "";
    rightButton.innerHTML = "";

    if (node.choices.length === 0) {
        const errorElement = document.getElementById("errorM");

        errorElement.textContent = "Blank";
        leftButton.appendChild(message);
        rightButton.appendChild(message);
    
    } else {
        const choice1 = node.choices[0];
        const choice2 = node.choices[1];

        leftButton.textContent = choice1.text;
        leftButton.onclick = function () {
            displayNode(choice1.next);
        }

        rightButton.textContent = choice2.text;
        rightButton.onclick = function() {
            displayNode(choice2.next);
        }
    }
}



displayNode(0);