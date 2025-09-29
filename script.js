let evanAge = 19;
let evanName = 'Evan';
let evanHeight = 172.72; //This is in CM

console.log(`${typeof evanAge} \n${typeof evanName} \n${typeof evanHeight}`);

// This is arithmetic
console.log(
  `This is the age of Evan's siblings! Natalie: ${evanAge - 3} Eli: ${
    evanAge - 5
  }`
); //Sister was born 3 years after me, and brother 5 years.

// Logical operator
if (evanAge >= 18) {
  console.log('Evan can vote!');
} else {
  console.log('Evan cannot vote.');
}

var evanHeightinInches;
//Converts my CM measurement to Inches.
evanHeight >= 1
  ? (evanHeightinInches = evanHeight * 0.3937008)
  : console.log(
      "There seems to be an issue in the current measurement of Evan's height."
    );

// To fixed limits the amount of numbers after my decimal.
console.log(evanHeightinInches.toFixed(2) + ' Inches');

// Here may be a time when you want to put a number to a string.
// I convert my height in inches and age to a string.
var evanInfo =
  evanName +
  ' ' +
  String(evanHeightinInches.toFixed(2)) +
  ' ' +
  String(evanAge);
console.log(evanInfo);

let projects = [
  {
    id: 1,
    title: 'Zoo 6.5B',
    description:
      'A zoo that allows guests to feed and adopt animals. Also utilizes OOP allowing the codebase to easily handle more animals.',
    technologiesUsed: 'C#',
  },
  {
    id: 2,
    title: 'Lego Manufacturer Database',
    description:
      'A SQL Database that has individual sets, manufacturers, themes, and employees',
    technologiesUsed: 'SQL',
  },
  {
    id: 3,
    title: 'Duck',
    description:
      'A project that utilizes the strategy design pattern allowing the ability to add many ducks with different behaviors. Like move, quack, and fly.',
    technologiesUsed: 'C#',
  },
];
try {
  console.table(projects);
} catch {
  console.log(
    'An error occured trying to log the project table to the console.'
  );
}







































/*
// This is a function for validating phone numbers.
function validatePhoneNumber() {
  const userPhoneInput = document.querySelector('#phoneNumber');
  // This converts it to a string for my regularexpression comparison.
  const userPhoneComparison = userPhoneInput.value;

  // Regular expression used to make sure user put in a valid phone number.
  /* 
    A Regular Expression is a sequence of characters that forms a search pattern.
    RegExp are be used for:

    Text searching
    Text replacing
    Text validation
  *
  const phoneRegex = /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/gm;

  // If it is not alert the user that it is not a valid phone number.
  if (!phoneRegex.test(userPhoneComparison)) {
    // Just incase the user put in a invalid number after having it valid make it hidden.
    document.getElementById('submit-button').style.visibility = 'hidden';

    // Alerting the user of an invalid number.
    window.alert(
      'PHONE NUMBER DOES NOT WORK. Please put in a different phone number.'
    );
  } else {
    document.getElementById('submit-button').style.visibility = 'visible';
  }
}

window.onload = () => {
  // populating my projects list.
  populateProjectList();
  document.getElementById('submit-button').style.visibility = 'hidden';
};

function populateProjectList() {
  const projectDiv = document.getElementById('projectList');

  // So for every project in my list give it a div and p elements.
  // The p elements will contain the info needed for the user like its id, title, and descreption.
  projects.forEach((p) => {
    let div = document.createElement('div');
    let para = document.createElement('p');

    div.append(para);
    // This class name is needed incase I need to access it later for a style or maybe a removal.
    div.className = 'projectListItem';
    div.id = `${p.title}`;
    para.textContent = `ID: ${p.id} Title: ${p.title} | Desc: ${p.description}`;
    projectDiv.append(div);
  });
}

// This is a funciton to reload the projects back and put in a different title filter.
function reloadProjectList() {
  const listToRemove = document.querySelectorAll('.projectListItem');

  listToRemove.forEach((i) => i.remove());

  populateProjectList();
}

function filterProject() {
  const projectFilterText = document.querySelector('#projectFilterInput');
  const projectTitleCheck = projectFilterText.value;

  // This is an array that will get logged to the console.
  let projectTitlesThatMatch = new Array();

  // Try to go in the projects array.
  try {
    projects.forEach((p) => {
      // Go through each of the projects and see if the title matches what the user put in... If if did push it to my array. else remove it form the website projects container.
      if (p.title === projectTitleCheck) {
        projectTitlesThatMatch.push(p);
      } else {
        const projectToRemove = p.title;
        document.getElementById(projectToRemove).remove();
      }
    });

    // If there is a project that matches let the user know and log it to the console.
    if (projectTitlesThatMatch.length != 0) {
      console.log('There is a match!');
      console.table(projectTitlesThatMatch);
    }
    // otherwise let them know nothing matched.
    else {
      console.log(
        `Sorry none of my project titles match: (${projectTitleCheck}) please view my project list again.`
      );
    }
  } catch {
    // Catch just incase the projects array did not get initizliaed or maybe a removal happened somewhere that made the index 0.
    console.log(
      'Sorry an error occured trying to filter out projects. \nThe projects array likely failed to initialize or empty.'
    );
  }
}

const projectFilterButton = document.getElementById('projectFilterButton');
projectFilterButton.addEventListener('click', filterProject);

const projectReloadButton = document.getElementById('reloadProjects');
projectReloadButton.addEventListener('click', reloadProjectList);

const phoneNumberBox = document.getElementById('phoneNumber');
phoneNumberBox.addEventListener('blur', validatePhoneNumber);
*/