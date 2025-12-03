import { sanitize } from './sanitize.js';

let projectSchema = {
  title: 'Project',
  description: 'A schema for Evans project JSON object to follow.',
  type: 'object',
  properties: {
    id: { type: 'number' },
    title: { type: 'string' },
    description: { type: 'string' },
    technologiesUsed: { type: 'array' },
  },
  required: ['id', 'title', 'description', 'technologiesUsed'],
  additionalProperties: false,
};
let testObj = {
  id: 6,
  title: 'Test',
  description: 'this is a test',
  technologiesUsed: 'HTML and CSS',
};
console.log(tv4.validate(testObj, projectSchema));

// Creating a project class for my portfolio items.
// I have a private field for the ID.
const projectClass = class {
  #id;
  constructor(id, title, description, technologiesUsed) {
    this.#id = id;
    this.title = title;
    this.description = description;
    this.technologiesUsed = technologiesUsed;
  }

  get getProjectID() {
    return this.#id;
  }
  toJSON() {
    return {
      id: this.getProjectID,
      title: this.title,
      description: this.description,
      technologiesUsed: this.technologiesUsed,
    };
  }
};

// Now I will use closure here to make sure that a private field of projects is stored.
// This should ensure that I can see when debugging later where code is pushing projects into an array
const projectHandling = function () {
  let projectList = new Array(0);

  /**
   * This will push an object into the project list array
   * And again will let me see where in the code someone accesses this function to push a project
   * This can help when someone else or maybe me cannot accedentally push something into this array thinking it was something else.
   * @param {*} proj this is the project getting pushed into the array.
   */
  function addProject(proj) {
    try {
      projectList.forEach((p) => {
        if (JSON.parse(p).id === Number(proj.getProjectID)) {
          throw new Error('Please do not use duplicate Project IDs ');
        }
      });
      // let stringified = proj.stringify();
      let stringified = JSON.stringify(proj);
      console.log(
        tv4.validate(JSON.parse(stringified), projectSchema),
        'Project being added passed my schema test'
      );

      // If the added project matches REQUIRED SCHEMA then..
      if (tv4.validate(JSON.parse(stringified), projectSchema)) {
        projectList.push(stringified);
      } else {
        console.log(
          'Project wished to be added did not match required schema \nPlease double check object being added.'
        );
      }
    } catch (e) {
      console.log('Error happened in trying to push a project ' + e.message);
    }
  }

  /**
   * REMEMBER THE ID IS ONLY GIVEN A GETTER thus once its in and validated NO ONE CAN TOUCH IT
   * the pro being that it will make to where it will not remove a project with a duplicate ID
   * @param {*} Id this is the ID of the project we want to remove
   */
  function removeProject(Id) {
    /**
     * Okay go through each project in the array
     * If the ID checks matches input get the index of that project
     * And splice it at that index.
     */
    try {
      projectList.forEach((p) => {
        if (p.getProjectID === Id) {
          let Index = projectList.indexOf(p);
          if (Index > -1) {
            projectList.splice(Index, 1);
          }
        }
      });
    } catch (e) {
      console.log('Error occured trying to remove a project' + e.message);
    }
  }

  function printOutArray() {
    let parsedProjects = projectList.map((p) => JSON.parse(p));
    console.table(parsedProjects);
  }

  /**
   * This is so you can get the array when populating the page.
   * @returns The array of project
   */
  function getArray() {
    try {
      let parsedProjects = projectList.map((p) => JSON.parse(p));
      return parsedProjects;
    } catch (e) {
      console.log('Error occured trying to get the projects array' + e.message);
    }
  }

  return { addProject, removeProject, printOutArray, getArray };
};

// This is where closures and encapsulation shall be utilized so that I can protect the projects array
// From being accessed anywhere.
const projectListArray = projectHandling();

document.addEventListener('DOMContentLoaded', async () => {
  // let project1 = new projectClass(
  //   1,
  //   'Zoo 6.5B',
  //   'A zoo that allows guests to feed and adopt animals. Also utilizes OOP allowing the codebase to easily handle more animals.',
  //   'C#'
  // );
  // let project2 = new projectClass(
  //   2,
  //   'Lego Manufacturer Database',
  //   'A SQL Database that has individual sets, manufacturers, themes, and employees',
  //   'SQL'
  // );
  // let project3 = new projectClass(
  //   3,
  //   'Duck',
  //   'A project that utilizes the strategy design pattern allowing the ability to add many ducks with different behaviors. Like move, quack, and fly.',
  //   'C#'
  // );``

  // projectListArray.addProject(project1);
  // projectListArray.addProject(project2);
  // projectListArray.addProject(project3);

  // TODO
  /**
   * Okay so instead of manually instantiating a new prject object
   * We can just fetch from my JSON file.
   * Now the json file is an array of projects so we can loop through them all and add them to my projects list.
   */
  const theProjectJSON_Objects = await fetch('./projects.json').then((body) => {
    return body.json();
  });
  console.log(theProjectJSON_Objects.length);
  for (let i = 0; i < theProjectJSON_Objects.length; i++) {
    projectListArray.addProject(theProjectJSON_Objects[i]);
  }

  populateProjectList();
});

function populateProjectList() {
  try {
    let projectDiv = document.getElementById('projectList');
    if (!projectDiv) {
      // I could throw an error here if it cannot get my projectList.
      // throw new Error('Error trying to find the projectDiv to populate Evan\'s projects into.');
      // Otherwise here I just make a new one in javascript.

      // Finding the other div's and removing it so its just my nav bar.
      let otherDivs = document.getElementsByTagName('div');
      for (let i = 0; i < otherDivs.length; i++) {
        otherDivs[i].remove();
      }

      // Creating the new div and input and buttons.
      let newDiv = document.createElement('div');
      let newInput = document.createElement('input');
      let newButton1 = document.createElement('button');
      let newButton2 = document.createElement('button');

      // Assigning values to the new elements replacing the "unfound" projectList.
      newDiv.id = 'projectList';

      newInput.type = 'text';
      newInput.id = 'projectFilterInput';
      newInput.placeholder = 'Duck';

      newButton1.id = 'projectFilterButton';
      newButton1.textContent = 'Filter2';
      newButton2.id = 'reloadProjects';
      newButton2.textContent = 'Reload2';

      newDiv.appendChild(newInput);
      newDiv.appendChild(newButton1);
      newDiv.appendChild(newButton2);

      // Now getting the body of the html and appending it to the body.
      let htmlBody = document.getElementById('projectsListBody');
      htmlBody.append(newDiv);

      // And now reassigning the project div so that the rest of the code works aswell.
      projectDiv = newDiv;
    }
    // So for every project in my list give it a div and p elements.
    // The p elements will contain the info needed for the user like its id, title, and descreption.

    if (!projectListArray) {
      // Again I can throw an error here to show in the console... Or just replace it here.
      // throw new Error('Projects array failed to inialize to populate the project list.');
      let project1 = new projectClass(
        1,
        'Zoo 6.5B',
        'A zoo that allows guests to feed and adopt animals. Also utilizes OOP allowing the codebase to easily handle more animals.',
        'C#'
      );
      let project2 = new projectClass(
        2,
        'Lego Manufacturer Database',
        'A SQL Database that has individual sets, manufacturers, themes, and employees',
        'SQL'
      );
      let project3 = new projectClass(
        3,
        'Duck',
        'A project that utilizes the strategy design pattern allowing the ability to add many ducks with different behaviors. Like move, quack, and fly.',
        'C#'
      );

      projectListArray.addProject(project1);
      projectListArray.addProject(project2);
      projectListArray.addProject(project3);
    }

    let iterateThisArray = projectListArray.getArray();

    iterateThisArray.forEach((p) => {
      let div = document.createElement('div');
      let para = document.createElement('p');

      // Using array desturing to hlpe populate my projects list.
      const { title, description } = p;

      try {
        // const {firstName, lastName, age, job="unemployed"} = person2;

        div.append(para);
        // This class name is needed incase I need to access it later for a style or maybe a removal.
        div.className = 'projectListItem';
        div.id = `${p.title}`;
        para.textContent = `ID: ${p.id} Title: ${title} | Desc: ${description}`;
        projectDiv.append(div);
      } catch (e) {
        // If something goes wrong in appending my divs to the projectsDiv lets leave a friendly message for debugging.
        throw new Error(
          `Error happened in trying to append one of Evan's projects to the projectDiv: ${e.message}`
        );
      }
    });
  } catch (e) {
    console.log(`Error happend when populating the project list: ${e.message}`);
  }
}

// This is a funciton to reload the projects back and put in a different title filter.
function reloadProjectList() {
  try {
    const listToRemove = document.querySelectorAll('.projectListItem');
    if (!listToRemove) {
      throw new Error('Could not find a list to remove');
    }

    try {
      listToRemove.forEach((i) => i.remove());
    } catch (e) {
      throw new Error(
        `Error occured trying to remove projectListItems from evans project list ${e.message}`
      );
    }

    populateProjectList();
  } catch (e) {
    console.log(`Error happend in reloading the Project List: ${e.message}`);
  }
}

function filterProject() {
  try {
    const projectFilterText = document.querySelector('#projectFilterInput');
    if (!projectFilterText) {
      throw new Error('Project filter Input. Could not be found.');
    }
    const projectTitleCheck = projectFilterText.value;
    if (!projectTitleCheck) {
      throw new Error('Project filter value was not found.');
    } else {
      // Sanitizing input.
      projectFilterText.value = sanitize(projectFilterText);
    }

    // Just setting the search text back to empty after filter.
    projectFilterText.value = '';

    // This is an array that will get logged to the console.
    let projectTitlesThatMatch = new Array();

    // Try to go in the projects array.
    try {
      projectListArray.getArray().forEach((p) => {
        // Go through each of the projects and see if the title matches what the user put in... If if did push it to my array. else remove it form the website projects container.
        // Using Array destructuring to get the title of a project
        const { title } = p;
        if (title === projectTitleCheck) {
          projectTitlesThatMatch.push(p);
        } else {
          const projectToRemove = title;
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
  } catch (e) {
    console.log(`Error happened when filtering project: ${e.message}`);
  }
}

const projectFilterButton = document.getElementById('projectFilterButton');
projectFilterButton.addEventListener('click', filterProject);

const projectReloadButton = document.getElementById('reloadProjects');
projectReloadButton.addEventListener('click', reloadProjectList);
