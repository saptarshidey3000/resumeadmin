import type { Schema, Struct } from '@strapi/strapi';

export interface EducationEducation extends Struct.ComponentSchema {
  collectionName: 'components_education_educations';
  info: {
    displayName: 'education';
    icon: 'attachment';
  };
  attributes: {
    degree: Schema.Attribute.String;
    endDate: Schema.Attribute.Date;
    grade: Schema.Attribute.String;
    institution: Schema.Attribute.String;
    startDate: Schema.Attribute.Date;
  };
}

export interface SkillsSkills extends Struct.ComponentSchema {
  collectionName: 'components_skills_skills';
  info: {
    displayName: 'skills';
    icon: 'collapse';
  };
  attributes: {
    name: Schema.Attribute.String;
    rating: Schema.Attribute.Integer;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'education.education': EducationEducation;
      'skills.skills': SkillsSkills;
    }
  }
}
