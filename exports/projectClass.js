// Creating a project class for my portfolio items.
// I have a private field for the ID.
export const projectClass = class {
  constructor(title, description, technologiesUsed) {
    this.title = title;
    this.description = description;
    this.technologiesUsed = technologiesUsed;
  }

  toJSON() {
    return {
      title: this.title,
      description: this.description,
      technologiesUsed: this.technologiesUsed,
    };
  }
};

export const projectSchema = {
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