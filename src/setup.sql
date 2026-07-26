DROP TABLE IF EXISTS volunteer;
DROP TABLE IF EXISTS project_category;
DROP TABLE IF EXISTS project;
DROP TABLE IF EXISTS category;
DROP TABLE IF EXISTS organization;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS roles;

CREATE TABLE roles (
  role_id SERIAL PRIMARY KEY,
  role_name VARCHAR(50) UNIQUE NOT NULL,
  role_description TEXT
);

CREATE TABLE users (
  user_id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role_id INTEGER REFERENCES roles(role_id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE organization (
  organization_id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  contact_email VARCHAR(255) NOT NULL UNIQUE,
  logo_filename VARCHAR(255) NOT NULL
);

CREATE TABLE project (
  project_id SERIAL PRIMARY KEY,
  organization_id INTEGER NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(150) NOT NULL,
  date DATE NOT NULL,
  FOREIGN KEY (organization_id) REFERENCES organization (organization_id) ON DELETE CASCADE
);

CREATE TABLE category (
  category_id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE project_category (
  project_id INTEGER NOT NULL,
  category_id INTEGER NOT NULL,
  PRIMARY KEY (project_id, category_id),
  FOREIGN KEY (project_id) REFERENCES project (project_id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES category (category_id) ON DELETE CASCADE
);

CREATE TABLE volunteer (
  user_id INTEGER NOT NULL,
  project_id INTEGER NOT NULL,
  PRIMARY KEY (user_id, project_id),
  FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE CASCADE,
  FOREIGN KEY (project_id) REFERENCES project (project_id) ON DELETE CASCADE
);

INSERT INTO roles (role_name, role_description) VALUES
('admin', 'Full administrative access to manage organizations, projects, and categories.'),
('volunteer', 'Registered user who can sign up to volunteer for projects.');

INSERT INTO organization (name, description, contact_email, logo_filename) VALUES
('Green Future Alliance', 'A nonprofit focused on local environmental cleanup and tree planting efforts.', 'contact@greenfuturealliance.org', 'org-green-future.svg'),
('Riverbend Literacy Project', 'Provides free tutoring and reading programs for kids in underserved neighborhoods.', 'hello@riverbendliteracy.org', 'org-riverbend.svg'),
('Helping Hands Food Bank', 'Collects and distributes food to families facing food insecurity.', 'info@helpinghandsfoodbank.org', 'org-helping-hands.svg'),
('Community Wellness Center', 'Offers free health screenings and wellness workshops to the community.', 'contact@communitywellness.org', 'org-wellness.svg');

INSERT INTO category (name) VALUES
('Environmental'),
('Educational'),
('Community Service'),
('Health and Wellness');

INSERT INTO project (organization_id, title, description, location, date) VALUES
(1, 'Riverside Cleanup Day', 'Help clear litter and debris along the river trail.', 'Riverside Park', '2026-08-02'),
(1, 'Community Tree Planting', 'Plant native trees along Main Street to restore shade cover.', 'Main Street', '2026-08-09'),
(1, 'Recycling Awareness Drive', 'Set up recycling info booths at the farmers market.', 'Downtown Farmers Market', '2026-08-16'),
(1, 'Creek Restoration Project', 'Remove invasive plants along Willow Creek.', 'Willow Creek', '2026-08-23'),
(1, 'Neighborhood Garden Build', 'Build raised garden beds for a community garden.', 'Elmwood Community Garden', '2026-08-30'),
(2, 'After-School Tutoring', 'Weekly reading and homework help for elementary students.', 'Riverbend Elementary', '2026-08-03'),
(2, 'Summer Reading Program', 'Lead small group reading sessions for kids during summer break.', 'Riverbend Public Library', '2026-08-10'),
(2, 'Book Drive', 'Collect and sort donated books for the literacy lending library.', 'Riverbend Community Center', '2026-08-17'),
(2, 'Adult Literacy Workshop', 'Assist with a weekly adult reading and writing workshop.', 'Riverbend Public Library', '2026-08-24'),
(2, 'Family Reading Night', 'Help run a family literacy night with games and read-alouds.', 'Riverbend Elementary', '2026-08-31'),
(3, 'Weekend Food Drive', 'Sort and pack donated food for delivery to local families.', 'Helping Hands Warehouse', '2026-08-01'),
(3, 'Mobile Pantry Delivery', 'Help load and deliver food boxes to homebound families.', 'Various neighborhoods', '2026-08-08'),
(3, 'Holiday Meal Packing', 'Pack holiday meal kits for families in need.', 'Helping Hands Warehouse', '2026-08-15'),
(3, 'Community Garden Harvest', 'Harvest produce from the community garden for the food bank.', 'Helping Hands Garden', '2026-08-22'),
(3, 'Food Sorting Saturday', 'Sort bulk food donations for distribution.', 'Helping Hands Warehouse', '2026-08-29'),
(4, 'Community Health Fair', 'Assist with setup and check-in at a free community health screening event.', 'Community Center', '2026-08-05'),
(4, 'Senior Wellness Walk', 'Support a guided walking and stretching session for seniors.', 'Lakeside Park', '2026-08-12'),
(4, 'Blood Pressure Screening Day', 'Help staff a free blood pressure and wellness check event.', 'Community Wellness Center', '2026-08-19'),
(4, 'Mental Health Awareness Workshop', 'Assist with a community workshop on stress management.', 'Community Center', '2026-08-26'),
(4, 'Fitness in the Park', 'Help lead a free outdoor group fitness class.', 'Lakeside Park', '2026-09-02');

INSERT INTO project_category (project_id, category_id) VALUES
(1, 1), (2, 1), (3, 1), (4, 1), (5, 1),
(5, 3),
(6, 2), (7, 2), (8, 2), (9, 2), (10, 2),
(11, 3), (12, 3), (13, 3), (14, 3), (15, 3),
(14, 1),
(16, 4), (17, 4), (18, 4), (19, 4), (20, 4),
(16, 3);
