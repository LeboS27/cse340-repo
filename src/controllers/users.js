import bcrypt from 'bcrypt';
import { body, validationResult } from 'express-validator';
import { createUser, authenticateUser, getAllUsers } from '../models/users.js';
import { getVolunteeredProjects } from '../models/volunteers.js';

const registrationValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required.'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .isEmail()
    .withMessage('Enter a valid email address.')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters.')
];

const showUserRegistrationForm = (req, res) => {
  res.render('register', { title: 'Register' });
};

const processUserRegistrationForm = async (req, res) => {
  const results = validationResult(req);
  if (!results.isEmpty()) {
    results.array().forEach((error) => {
      req.flash('error', error.msg);
    });
    return res.redirect('/register');
  }

  const { name, email, password } = req.body;

  try {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    await createUser(name, email, passwordHash);

    req.flash('success', 'Account created! Please log in.');
    res.redirect('/login');
  } catch (error) {
    if (error.code === '23505') {
      req.flash('error', 'An account with that email already exists.');
      return res.redirect('/register');
    }
    throw error;
  }
};

const showLoginForm = (req, res) => {
  res.render('login', { title: 'Log In' });
};

const processLoginForm = async (req, res) => {
  const { email, password } = req.body;
  const user = await authenticateUser(email, password);

  if (!user) {
    req.flash('error', 'Incorrect email or password.');
    return res.redirect('/login');
  }

  req.session.user = user;
  req.flash('success', `Welcome back, ${user.name}!`);
  res.redirect('/dashboard');
};

const processLogout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
};

const showDashboard = async (req, res) => {
  const user = req.session.user;
  const volunteeredProjects = await getVolunteeredProjects(user.user_id);
  res.render('dashboard', {
    title: 'Dashboard',
    name: user.name,
    email: user.email,
    volunteeredProjects
  });
};

const showUsersPage = async (req, res) => {
  const users = await getAllUsers();
  res.render('users', { title: 'Registered Users', users });
};

const requireLogin = (req, res, next) => {
  if (!req.session || !req.session.user) {
    req.flash('error', 'You must be logged in to access that page.');
    return res.redirect('/login');
  }
  next();
};

const requireRole = (role) => (req, res, next) => {
  if (!req.session || !req.session.user) {
    req.flash('error', 'You must be logged in to access that page.');
    return res.redirect('/login');
  }
  if (req.session.user.role_name !== role) {
    req.flash('error', 'You do not have permission to access that page.');
    return res.redirect('/dashboard');
  }
  next();
};

export {
  registrationValidation,
  showUserRegistrationForm,
  processUserRegistrationForm,
  showLoginForm,
  processLoginForm,
  processLogout,
  showDashboard,
  showUsersPage,
  requireLogin,
  requireRole
};
