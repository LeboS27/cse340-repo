import { body, validationResult } from 'express-validator';
import {
  getAllOrganizations,
  getOrganizationDetails,
  createOrganization,
  updateOrganization
} from '../models/organizations.js';
import { getProjectsByOrganization } from '../models/projects.js';

const showOrganizationsPage = async (req, res) => {
  const organizations = await getAllOrganizations();
  res.render('organizations', { title: 'Organizations', organizations });
};

const showOrganizationDetailsPage = async (req, res, next) => {
  const organizationDetails = await getOrganizationDetails(req.params.id);
  if (!organizationDetails) {
    return next();
  }
  const projects = await getProjectsByOrganization(req.params.id);
  res.render('organization', { title: organizationDetails.name, organizationDetails, projects });
};

const organizationValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Organization name is required.')
    .isLength({ max: 150 })
    .withMessage('Organization name must be under 150 characters.'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required.'),
  body('contactEmail')
    .trim()
    .notEmpty()
    .withMessage('Contact email is required.')
    .isEmail()
    .withMessage('Enter a valid email address.')
    .normalizeEmail(),
  body('logoFilename')
    .trim()
    .notEmpty()
    .withMessage('Logo filename is required.')
];

const showNewOrganizationForm = (req, res) => {
  res.render('new-organization', { title: 'New Organization' });
};

const processNewOrganizationForm = async (req, res) => {
  const results = validationResult(req);
  if (!results.isEmpty()) {
    results.array().forEach((error) => {
      req.flash('error', error.msg);
    });
    return res.redirect('/new-organization');
  }

  const { name, description, contactEmail, logoFilename } = req.body;

  try {
    const organizationId = await createOrganization(name, description, contactEmail, logoFilename);
    req.flash('success', 'Organization added successfully!');
    res.redirect(`/organization/${organizationId}`);
  } catch (error) {
    if (error.code === '23505') {
      req.flash('error', 'An organization with that contact email already exists.');
      return res.redirect('/new-organization');
    }
    throw error;
  }
};

const showEditOrganizationForm = async (req, res, next) => {
  const organizationId = req.params.id;
  const organizationDetails = await getOrganizationDetails(organizationId);
  if (!organizationDetails) {
    return next();
  }
  res.render('edit-organization', { title: 'Edit Organization', organizationDetails });
};

const processEditOrganizationForm = async (req, res) => {
  const organizationId = req.params.id;
  const results = validationResult(req);
  if (!results.isEmpty()) {
    results.array().forEach((error) => {
      req.flash('error', error.msg);
    });
    return res.redirect(`/edit-organization/${organizationId}`);
  }

  const { name, description, contactEmail, logoFilename } = req.body;

  try {
    await updateOrganization(organizationId, name, description, contactEmail, logoFilename);
    req.flash('success', 'Organization updated successfully!');
    res.redirect(`/organization/${organizationId}`);
  } catch (error) {
    if (error.code === '23505') {
      req.flash('error', 'An organization with that contact email already exists.');
      return res.redirect(`/edit-organization/${organizationId}`);
    }
    throw error;
  }
};

export {
  showOrganizationsPage,
  showOrganizationDetailsPage,
  organizationValidation,
  showNewOrganizationForm,
  processNewOrganizationForm,
  showEditOrganizationForm,
  processEditOrganizationForm
};
