import { getAllOrganizations, getOrganizationById } from '../models/organizations.js';

const showOrganizationsPage = async (req, res) => {
  const organizations = await getAllOrganizations();
  res.render('organizations', { title: 'Organizations', organizations });
};

const showOrganizationDetailsPage = async (req, res, next) => {
  const organization = await getOrganizationById(req.params.id);
  if (!organization) {
    return next();
  }
  res.render('organization', { title: organization.name, organization });
};

export { showOrganizationsPage, showOrganizationDetailsPage };
