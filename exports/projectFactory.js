import { projectClass } from "./projectClass.js"

/**
 * A factory function for making a project
 * @param {} id of the project
 * @param {*} title of the project
 * @param {*} desc of the project
 * @param {*} technologiesUsed technologies used in the project like, C#
 */
export const createProject = (title, desc, technologiesUsed) => {

    if(!(Array.isArray(technologiesUsed))){
        console.warn('Attempt to make a project with improper technologies used: ', technologiesUsed);
        return;
    }

    return new projectClass(title, desc, technologiesUsed);
}