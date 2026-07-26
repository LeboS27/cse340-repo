import { body, validationResult } from 'express-validator';
import { getUpcomingProjects, getProjectDetails, createProject, updateProject } from '../models/projects.js';
import { getCategoriesByProject } from '../models/categories.js';
import { getAllOrganizations } from '../models/organizations.js';
import { isVolunteering } from '../models/volunteers.js';

const NUMBER_OF_UPCOMING_PROJECTS = 5;

const showProjectsPage = async (req, res) => {
  const projects = await getUpcomingProjects(NUMBER_OF_UPCOMING_PROJECTS);
  res.render('projects', { title: 'Upcoming Service Projects', projects });
};

const showProjectDetailsPage = async (req, res, next) => {
  const project = await getProjectDetails(req.params.id);
  if (!project) {
    return next();
  }
  const categories = await getCategoriesByProject(req.params.id);

  let volunteering = false;
  if (req.session.user) {
    volunteering = await isVolunteering(req.session.user.user_id, req.params.id);
  }

  res.render('project', { title: project.title, project, categories, volunteering });
};

const projectValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required.')
    .isLength({ max: 150 })
    .withMessage('Title must be under 150 characters.'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required.'),
  body('location')
    .trim()
    .notEmpty()
    .withMessage('Location is required.')
    .isLength({ max: 150 })
    .withMessage('Location must be under 150 characters.'),
  body('date')
    .trim()
    .notEmpty()
    .withMessage('Date is required.')
    .isDate()
    .withMessage('Enter a valid date.'),
  body('organizationId')
    .notEmpty()
    .withMessage('Organization is required.')
    .isInt()
    .withMessage('Invalid organization.')
];

const showNewProjectForm = async (req, res) => {
  const organizations = await getAllOrganizations();
  res.render('new-project', { title: 'New Project', organizations });
};

const processNewProjectForm = async (req, res) => {
  const results = validationResult(req);
  if (!results.isEmpty()) {
    results.array().forEach((error) => {
      req.flash('error', error.msg);
    });
    return res.redirect('/new-project');
  }

  const { title, description, location, date, organizationId } = req.body;
  const projectId = await createProject(title, description, location, date, organizationId);

  req.flash('success', 'Project added successfully!');
  res.redirect(`/project/${projectId}`);
};

const showEditProjectForm = async (req, res, next) => {
  const projectId = req.params.id;
  const project = await getProjectDetails(projectId);
  if (!project) {
    return next();
  }
  const organizations = await getAllOrganizations();
  res.render('edit-project', { title: 'Edit Project', project, organizations });
};

const processEditProjectForm = async (req, res) => {
  const projectId = req.params.id;
  const results = validationResult(req);
  if (!results.isEmpty()) {
    results.array().forEach((error) => {
      req.flash('error', error.msg);
    });
    return res.redirect(`/edit-project/${projectId}`);
  }

  const { title, description, location, date, organizationId } = req.body;
  await updateProject(projectId, title, description, location, date, organizationId);

  req.flash('success', 'Project updated successfully!');
  res.redirect(`/project/${projectId}`);
};

export {
  showProjectsPage,
  showProjectDetailsPage,
  projectValidation,
  showNewProjectForm,
  processNewProjectForm,
  showEditProjectForm,
  processEditProjectForm
};
