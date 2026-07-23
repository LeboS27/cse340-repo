import { getUpcomingProjects, getProjectDetails } from '../models/projects.js';
import { getCategoriesByProject } from '../models/categories.js';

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
  res.render('project', { title: project.title, project, categories });
};

export { showProjectsPage, showProjectDetailsPage };
