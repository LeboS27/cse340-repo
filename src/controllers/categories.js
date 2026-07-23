import { body, validationResult } from 'express-validator';
import {
  getAllCategories,
  getCategoryById,
  getProjectsByCategory,
  createCategory,
  updateCategory
} from '../models/categories.js';

const showCategoriesPage = async (req, res) => {
  const categories = await getAllCategories();
  res.render('categories', { title: 'Categories', categories });
};

const showCategoryDetailsPage = async (req, res, next) => {
  const category = await getCategoryById(req.params.id);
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
  const categoryId = await createCategory(name);

  req.flash('success', 'Category added successfully!');
  res.redirect(`/category/${categoryId}`);
};

const showEditCategoryForm = async (req, res, next) => {
  const categoryId = req.params.id;
  const category = await getCategoryById(categoryId);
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
  await updateCategory(categoryId, name);

  req.flash('success', 'Category updated successfully!');
  res.redirect(`/category/${categoryId}`);
};

export {
  showCategoriesPage,
  showCategoryDetailsPage,
  categoryValidation,
  showNewCategoryForm,
  processNewCategoryForm,
  showEditCategoryForm,
  processEditCategoryForm
};
