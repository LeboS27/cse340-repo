import { body, validationResult } from 'express-validator';
import {
  getAllCategories,
  getCategoryDetails,
  getCategoriesByProject,
  getProjectsByCategory,
  createCategory,
  updateCategory,
  updateCategoryAssignments
} from '../models/categories.js';
import { getProjectDetails } from '../models/projects.js';

const showCategoriesPage = async (req, res) => {
  const categories = await getAllCategories();
  res.render('categories', { title: 'Categories', categories });
};

const showCategoryDetailsPage = async (req, res, next) => {
  const category = await getCategoryDetails(req.params.id);
  if (!category) {
    return next();
  }
  const projects = await getProjectsByCategory(req.params.id);
  res.render('category', { title: category.name, category, projects });
};

const categoryValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Category name is required.')
    .isLength({ min: 3, max: 100 })
    .withMessage('Category name must be between 3 and 100 characters.')
];

const showNewCategoryForm = (req, res) => {
  res.render('new-category', { title: 'New Category' });
};

const processNewCategoryForm = async (req, res) => {
  const results = validationResult(req);
  if (!results.isEmpty()) {
    results.array().forEach((error) => {
      req.flash('error', error.msg);
    });
    return res.redirect('/new-category');
  }

  const { name } = req.body;

  try {
    const categoryId = await createCategory(name);
    req.flash('success', 'Category added successfully!');
    res.redirect(`/category/${categoryId}`);
  } catch (error) {
    if (error.code === '23505') {
      req.flash('error', 'A category with that name already exists.');
      return res.redirect('/new-category');
    }
    throw error;
  }
};

const showEditCategoryForm = async (req, res, next) => {
  const categoryId = req.params.id;
  const category = await getCategoryDetails(categoryId);
  if (!category) {
    return next();
  }
  res.render('edit-category', { title: 'Edit Category', category });
};

const processEditCategoryForm = async (req, res) => {
  const categoryId = req.params.id;
  const results = validationResult(req);
  if (!results.isEmpty()) {
    results.array().forEach((error) => {
      req.flash('error', error.msg);
    });
    return res.redirect(`/edit-category/${categoryId}`);
  }

  const { name } = req.body;

  try {
    await updateCategory(categoryId, name);
    req.flash('success', 'Category updated successfully!');
    res.redirect(`/category/${categoryId}`);
  } catch (error) {
    if (error.code === '23505') {
      req.flash('error', 'A category with that name already exists.');
      return res.redirect(`/edit-category/${categoryId}`);
    }
    throw error;
  }
};

const showAssignCategoriesPage = async (req, res, next) => {
  const projectId = req.params.projectId;
  const project = await getProjectDetails(projectId);
  if (!project) {
    return next();
  }
  const allCategories = await getAllCategories();
  const assignedCategories = await getCategoriesByProject(projectId);
  const assignedIds = assignedCategories.map((category) => category.category_id);
  res.render('assign-categories', { title: 'Assign Categories', project, allCategories, assignedIds });
};

const processAssignCategories = async (req, res) => {
  const projectId = req.params.projectId;
  let categoryIds = req.body.categoryIds || [];
  if (!Array.isArray(categoryIds)) {
    categoryIds = [categoryIds];
  }

  await updateCategoryAssignments(projectId, categoryIds);

  req.flash('success', 'Categories updated successfully!');
  res.redirect(`/project/${projectId}`);
};

export {
  showCategoriesPage,
  showCategoryDetailsPage,
  categoryValidation,
  showNewCategoryForm,
  processNewCategoryForm,
  showEditCategoryForm,
  processEditCategoryForm,
  showAssignCategoriesPage,
  processAssignCategories
};
