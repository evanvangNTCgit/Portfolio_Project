import { projectClass } from "./projectClass.js";

/**
 * A factory function for making a project
 * @param {*} title of the project
 * @param {*} desc of the project
 * @param {*} technologiesUsed technologies used in the project like, C#
 */
export const createProject = (title, desc, technologiesUsed, thumbnail) => {
  if (!Array.isArray(technologiesUsed)) {
    console.warn(
      "Attempt to make a project with improper technologies used: ",
      technologiesUsed,
    );
    return;
  } else if (technologiesUsed.length < 1) {
    console.warn(
        'Attempted to make a project with no technology tags.'
    );
    return;
  } else if (technologiesUsed.length > 0) {
    for(let i = 0; i < technologiesUsed.length; i++){
        if(typeof technologiesUsed[i] != 'string'){
            console.error(`Tried to make a project with an invalid technology tag ${technologiesUsed[i]}`)
            return;
        }
    }
  }
  else if (thumbnail.length < 0){
    console.warn('User tried to submit a project with out a thumbnail');
    return;
  }

  if (!title) {
    console.warn("Attmpted to make a project with no title");
    return;
  }

  if (!desc) {
    console.warn("Attmpted to make a project with no description.");
    return;
  }

  return new projectClass(title, desc, technologiesUsed, thumbnail);
};
