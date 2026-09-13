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

const projectHandling = function () {
  let projectList = [];

  function addProject(proj) {
    try {
      projectList.forEach((p) => {
        if (JSON.parse(p).id === Number(proj.getProjectID)) {
          throw new Error('Please do not use duplicate Project IDs');
        }
      });

      let stringified = JSON.stringify(proj);
      if (tv4.validate(JSON.parse(stringified), projectSchema)) {
        projectList.push(stringified);
      }
    } catch (e) {
      console.log('Error happened in trying to push a project ' + e.message);
    }
  }

  function removeProject(Id) {
    try {
      projectList.forEach((p) => {
        if (p.getProjectID === Id) {
          const index = projectList.indexOf(p);
          if (index > -1) projectList.splice(index, 1);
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

  function getArray() {
    try {
      return projectList.map((p) => JSON.parse(p));
    } catch (e) {
      console.log('Error occured trying to get the projects array' + e.message);
    }
  }

  return { addProject, removeProject, printOutArray, getArray };
};

const projectListArray = projectHandling();

document.addEventListener('DOMContentLoaded', async () => {
  const theProjectJSON_Objects = await fetch('/api/projects').then((body) => body.json());
  for (let i = 0; i < theProjectJSON_Objects.length; i++) {
    projectListArray.addProject(theProjectJSON_Objects[i]);
  }

  populateProjectList();
});

const projectFilterButton = document.getElementById('projectFilterButton');
const projectReloadButton = document.getElementById('reloadProjects');

if (projectFilterButton) {
  projectFilterButton.addEventListener('click', filterProject);
}

if (projectReloadButton) {
  projectReloadButton.addEventListener('click', reloadProjectList);
}

function populateProjectList() {
  try {
    const projectDiv = document.getElementById('projectList');

    if (!projectDiv) {
      return;
    }

    const iterateThisArray = projectListArray.getArray();

    iterateThisArray.forEach((p) => {
      if (!document.getElementById(p.title)) {
        const div = document.createElement('div');
        const para = document.createElement('p');
        div.className = 'projectListItem';
        div.id = `${p.title}`;
        para.textContent = `ID: ${p.id} Title: ${p.title} | Desc: ${p.description}`;
        div.append(para);
        projectDiv.append(div);
      }
    });
  } catch (e) {
    console.log(`Error happend when populating the project list: ${e.message}`);
  }
}

function reloadProjectList() {
  try {
    const listToRemove = document.querySelectorAll('.projectListItem');
    listToRemove.forEach((item) => item.remove());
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
    }

    projectFilterText.value = sanitize(projectFilterText.value);
    projectFilterText.value = '';

    let projectTitlesThatMatch = [];

    projectListArray.getArray().forEach((p) => {
      const { title } = p;
      if (title === projectTitleCheck) {
        projectTitlesThatMatch.push(p);
      } else {
        const projectToRemove = title;
        const element = document.getElementById(projectToRemove);
        if (element) element.remove();
      }
    });

    if (projectTitlesThatMatch.length !== 0) {
      console.log('There is a match!');
      console.table(projectTitlesThatMatch);
    } else {
      console.log(`Sorry none of my project titles match: (${projectTitleCheck}) please view my project list again.`);
    }
  } catch (e) {
    console.log(`Error happened when filtering project: ${e.message}`);
  }
}

