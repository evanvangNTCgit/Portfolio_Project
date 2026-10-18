const { createProject } = require("../../../exports/projectFactory");
const { projectClass } = require('../../../exports/projectClass')

describe("Project factory should create a new project with the given details", () => {
  it("Returns a new project when all parameters are valid", async () => {
    
    const title = "My Project";
    const desc = "This is a project";
    const technologiesUsed = ["C#", "JavaScript"];

    const project = createProject(title, desc, technologiesUsed);

    // console.table(project);
    expect(project.Title).toBe(title);
    expect(project.Description).toBe(desc);
    expect(project.Technologies).toBe(technologiesUsed);
    expect(project).toBeInstanceOf(projectClass);
  });

  it("Returns nothing when title is invalid", async () => {
    const title = null;
    const desc = "This is a project";
    const technologiesUsed = ["C#", "JavaScript"];

    const project = createProject(title, desc, technologiesUsed);
    expect(project).toBeUndefined();
  });

  it("Returns nothing when desc is invalid", async () => {
    const title = "My Project";
    const desc = null;
    const technologiesUsed = ["C#", "JavaScript"];

    const project = createProject(title, desc, technologiesUsed);
    expect(project).toBeUndefined();
  });

  it("Returns nothing when technologiesUsed is not an array", async () => {
    const title = "My Project";
    const desc = "This is a project";
    const technologiesUsed = "C#";

    const project = createProject(title, desc, technologiesUsed);
    expect(project).toBeUndefined();
  });

  it("Returns nothing when technologiesUsed is an empty array", async () => {
    const title = "My Project";
    const desc = "This is a project";
    const technologiesUsed = [];

    const project = createProject(title, desc, technologiesUsed);
    expect(project).toBeUndefined();
  });

  it("Returns nothing when a new project when technologiesUsed is an array with invalid values", async () => {
    const title = "My Project";
    const desc = "This is a project";
    const technologiesUsed = ["Invalid Technology", 123, true];

    const project = createProject(title, desc, technologiesUsed);
    expect(project).toBeUndefined();
  });
});
