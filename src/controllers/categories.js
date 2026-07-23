import { getAllCategories, getCategoryById, getProjectsByCategory } from '../models/categories.js';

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

export { showCategoriesPage, showCategoryDetailsPage };
