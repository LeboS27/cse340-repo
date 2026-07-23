import db from './db.js';

const getAllCategories = async () => {
  const query = `SELECT category_id, name FROM category;`;
  const result = await db.query(query);
  return result.rows;
};

const getCategoryDetails = async (id) => {
  const query = `SELECT category_id, name FROM category WHERE category_id = $1;`;
  const result = await db.query(query, [id]);
  return result.rows[0];
};

const getCategoriesByProject = async (projectId) => {
  const query = `
    SELECT category.category_id, category.name
    FROM category
    JOIN project_category ON category.category_id = project_category.category_id
    WHERE project_category.project_id = $1;
  `;
  const result = await db.query(query, [projectId]);
  return result.rows;
};

const getProjectsByCategory = async (categoryId) => {
  const query = `
    SELECT project.project_id, project.title, project.date
    FROM project
    JOIN project_category ON project.project_id = project_category.project_id
    WHERE project_category.category_id = $1
    ORDER BY project.date ASC;
  `;
  const result = await db.query(query, [categoryId]);
  return result.rows;
};

const createCategory = async (name) => {
  const query = `
    INSERT INTO category (name)
    VALUES ($1)
    RETURNING category_id;
  `;
  const result = await db.query(query, [name]);
  return result.rows[0].category_id;
};

const updateCategory = async (categoryId, name) => {
  const query = `
    UPDATE category
    SET name = $1
    WHERE category_id = $2
    RETURNING category_id;
  `;
  const result = await db.query(query, [name, categoryId]);
  return result.rows[0];
};

const updateCategoryAssignments = async (projectId, categoryIds) => {
  await db.query('DELETE FROM project_category WHERE project_id = $1', [projectId]);
  for (const categoryId of categoryIds) {
    await db.query('INSERT INTO project_category (project_id, category_id) VALUES ($1, $2)', [projectId, categoryId]);
  }
};

export {
  getAllCategories,
  getCategoryDetails,
  getCategoriesByProject,
  getProjectsByCategory,
  createCategory,
  updateCategory,
  updateCategoryAssignments
};
