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

document.addEventListener('DOMContentLoaded', () => {
  populateProjectList();
});

function populateProjectList() {
  // Sprint B1: Adding a try catch here. And making custom messages for potential errors.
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

    //Sprint B1: Making sure projects exists.
    if (!projects) {
      // Again I can throw an error here to show in the console... Or just replace it here.
      // throw new Error('Projects array failed to inialize to populate the project list.');
      projects = [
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
    }

    projects.forEach((p) => {
      let div = document.createElement('div');
      let para = document.createElement('p');

      try {
        div.append(para);
        // This class name is needed incase I need to access it later for a style or maybe a removal.
        div.className = 'projectListItem';
        div.id = `${p.title}`;
        para.textContent = `ID: ${p.id} Title: ${p.title} | Desc: ${p.description}`;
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
  // Sprint B1: Adding a try catch and throwing errors if my variables cannot be found.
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
  // Sprint B1: Adding a try catch and throwing errors if my variables cannot be found.
  try {
    const projectFilterText = document.querySelector('#projectFilterInput');
    if (!projectFilterText) {
      throw new Error('Project filter Input. Could not be found.');
    }
    const projectTitleCheck = projectFilterText.value;
    if (!projectTitleCheck) {
      throw new Error('Project filter value was not found.');
    }

    // This is an array that will get logged to the console.
    let projectTitlesThatMatch = new Array();

    //Sprint B1: Making sure projects exists.
    if (!projects) {
      // Again I can throw an error here to show in the console... Or just replace it here.
      // throw new Error('Projects array failed to inialize to populate the project list.');
      projects = [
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
    }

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
  } catch (e) {
    console.log(`Error happened when filtering project: ${e.message}`);
  }
}

const projectFilterButton = document.getElementById('projectFilterButton');
projectFilterButton.addEventListener('click', filterProject);

const projectReloadButton = document.getElementById('reloadProjects');
projectReloadButton.addEventListener('click', reloadProjectList);

// Sprint B2: Portfolio Project Part 2:
// Protection from XSS and input sanitizaton
function sanitize(string) {
  try {
    // Check if a string is passed in...
    let isItAString = typeof string;
    if (isItAString !== 'string') {
      // Okay its not throw an error.
      throw new Error(
        'Parameter passed into sanitize method was not a string.'
      );
    }

    let sqlKeyWords = ['1=1', '1 = 1', 'SELECT', 'FROM', 'WHERE'];
    sqlKeyWords.forEach((i) => {
      if (string.includes(i)) {
        string = string.replace(i, 'BLANK');
        console.log('SUSPICIOUS ACTIVITY USER TRIED TO ACCESS SQL DATABASE', i);
      }
    });

    // Here are the special characters of such we want to change.
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      '/': '&#x2F;',
    };

    // If a string contains any of them replace it with what we put in the map.
    // If it sees a < and > replace them with &lt, & gt.
    const reg = /[&<>"'/]/gi;
    return string.replace(reg, (match) => map[match]);
  } catch (e) {
    console.log(e);
  }
}