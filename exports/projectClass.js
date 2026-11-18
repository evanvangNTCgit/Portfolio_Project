// Creating a project class for my portfolio items.
// I have a private field for the ID.
export const projectClass = class {
  constructor(title, description, technologiesUsed, thumbnail) {
    this.Title = title;
    this.Description = description;
    this.Technologies = technologiesUsed;
    this.Thumbnail = thumbnail;
  }

  toJSON() {
    return {
      Title: this.Title,
      Description: this.Description,
      Technologies: this.Technologies,
      Thumbnail: this.Thumbnail,
    };
  }
};

export const projectSchema = {
  title: "Project",
  description: "A schema for Evans project JSON object to follow.",
  type: "object",
  properties: {
    id: { type: "number" },
    title: { type: "string" },
    description: { type: "string" },
    thumbnail: { type: "string", format: "uri" },
    technologiesUsed: { type: "array" },
  },
  required: ["id", "title", "description", "technologiesUsed"],
  additionalProperties: false,
};
