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

const createProject = async (title, description, location, date, organizationId) => {
  const query = `
    INSERT INTO project (title, description, location, date, organization_id)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING project_id;
  `;
  const result = await db.query(query, [title, description, location, date, organizationId]);
  return result.rows[0].project_id;
};

const updateProject = async (projectId, title, description, location, date, organizationId) => {
  const query = `
    UPDATE project
    SET title = $1, description = $2, location = $3, date = $4, organization_id = $5
    WHERE project_id = $6
    RETURNING project_id;
  `;
  const result = await db.query(query, [title, description, location, date, organizationId, projectId]);
  return result.rows[0];
};

const getProjectsByOrganization = async (organizationId) => {
  const query = `
    SELECT project_id, title, description, location, date
    FROM project
    WHERE organization_id = $1
    ORDER BY date ASC;
  `;
  const result = await db.query(query, [organizationId]);
  return result.rows;
};

export { getUpcomingProjects, getProjectDetails, createProject, updateProject, getProjectsByOrganization };
