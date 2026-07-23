import db from './db.js';

const getUpcomingProjects = async (numberOfProjects) => {
  const query = `
    SELECT project.project_id, project.title, project.description, project.location, project.date,
           organization.organization_id, organization.name AS organization_name
    FROM project
    JOIN organization ON project.organization_id = organization.organization_id
    WHERE project.date >= CURRENT_DATE
    ORDER BY project.date ASC
    LIMIT $1;
  `;
  const result = await db.query(query, [numberOfProjects]);
  return result.rows;
};

const getProjectDetails = async (id) => {
  const query = `
    SELECT project.project_id, project.title, project.description, project.location, project.date,
           organization.organization_id, organization.name AS organization_name
    FROM project
    JOIN organization ON project.organization_id = organization.organization_id
    WHERE project.project_id = $1;
  `;
  const result = await db.query(query, [id]);
  return result.rows[0];
};

export { getUpcomingProjects, getProjectDetails };
