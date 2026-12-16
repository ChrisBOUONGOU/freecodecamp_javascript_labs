const questions = [
  {
    category: "Movie",
    question: "Who play the character Wolverine in Avenger?",
    choices: ["Hugh Jackman","Robert De Niro","Obi wan Kenobi"],
    answer: "Hugh Jackman",
  },
  {
    category: "Book",
    question: "Who have written Harry Potter?",
    choices: ["Stephen King","J. K. Rowling","Victor Hugo"],
    answer: "J. K. Rowling",
  },
  {
    category: "Book",
    question: "Whom have written Alex Rider?",
    choices: ["Paul McCarthy","Anthony Horowitz","Alex Dumas"],
    answer: "Anthony Horowitz",
  },
  {
    category: "Movie",
    question: "What is the main character in Iron Man?",
    choices: ["Toni Stark","Lex Luthors","Spider Man"],
    answer: "Toni Stark",
  },
  {
    category: "Movie",
    question: "Whom is the Sonic's rival?",
    choices: ["Shadow","Knuckles","Tails"],
    answer: "Shadow",
  },
  {
    category: "Game",
    question: "When is launched Sonic Adventure?",
    choices: ["1997","2001","1998"],
    answer: "1998",
  },
];

function getRandomQuestion(array){
    return array[Math.floor(Math.random()*4)];
}

function getRandomComputerChoice(array){
    return array[Math.floor(Math.random()*4)];
}

function getResults(ques,choi){
    if(ques.answer == choi){
      return "The computer's choice is correct!";
    }else{
      return `The computer's choice is wrong. The correct answer is: ${ques.answer}`;
    }
}

