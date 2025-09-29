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

window.onload = () => {
  // populating my projects list.
  populateProjectList();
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
