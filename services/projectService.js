const fs = require('fs').promises;
const path = require('path');

class ProjectService {
  constructor() {
    this.filePath = path.join(__dirname, '..', 'projects.json');
  }

  async getProjects() {
    const raw = await fs.readFile(this.filePath, 'utf8');
    return JSON.parse(raw);
  }

  async getProjectById(id) {
    const projects = await this.getProjects();
    return projects.find((project) => Number(project.id) === Number(id)) || null;
  }

  async addProject(projectInput) {
    const projects = await this.getProjects();

    const newProject = {
      id: projects.length ? Math.max(...projects.map((p) => Number(p.id))) + 1 : 1,
      title: projectInput.title,
      description: projectInput.description,
      technologiesUsed: projectInput.technologiesUsed,
    };

    projects.push(newProject);
    await fs.writeFile(this.filePath, JSON.stringify(projects, null, 2));

    return newProject;
  }
}

module.exports = ProjectService;
