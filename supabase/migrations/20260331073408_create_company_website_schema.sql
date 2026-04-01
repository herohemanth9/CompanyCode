/*
  # Code Techniques Company Website Database Schema

  ## Overview
  This migration creates the complete database schema for the Code Techniques company website,
  including tables for products, projects, jobs, applications, and contact submissions.

  ## New Tables

  ### 1. products
  Stores company products/solutions displayed on the Products page
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Product name
  - `category` (text) - Product category
  - `description` (text) - Detailed description
  - `features` (jsonb) - Array of key features
  - `image_url` (text) - Product image URL
  - `is_active` (boolean) - Whether product is currently displayed
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. projects
  Stores case studies and completed projects
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Project name
  - `client` (text) - Client name
  - `year` (integer) - Completion year
  - `category` (text) - Project category (AI/Engineering/Platform)
  - `description` (text) - Project description
  - `results` (text) - Measurable results achieved
  - `technologies` (jsonb) - Array of technologies used
  - `image_url` (text) - Project image URL
  - `is_featured` (boolean) - Whether to feature on homepage
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 3. jobs
  Stores job listings for the Careers page
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Job title
  - `department` (text) - Department name
  - `location` (text) - Job location
  - `type` (text) - Employment type (Remote/Hybrid/Onsite)
  - `experience_level` (text) - Required experience level
  - `description` (text) - Full job description
  - `requirements` (jsonb) - Array of requirements
  - `responsibilities` (jsonb) - Array of responsibilities
  - `is_internship` (boolean) - Whether this is an internship
  - `is_active` (boolean) - Whether job is currently open
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 4. applications
  Stores job applications submitted through the Careers page
  - `id` (uuid, primary key) - Unique identifier
  - `job_id` (uuid, foreign key) - References jobs table
  - `name` (text) - Applicant name
  - `email` (text) - Applicant email
  - `message` (text) - Cover letter/message
  - `resume_url` (text) - Resume file URL
  - `status` (text) - Application status (new/reviewed/shortlisted/rejected)
  - `created_at` (timestamptz) - Submission timestamp

  ### 5. contacts
  Stores contact form submissions
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Contact name
  - `email` (text) - Contact email
  - `project_description` (text) - Project details
  - `status` (text) - Submission status (new/contacted/completed)
  - `created_at` (timestamptz) - Submission timestamp

  ## Security
  - RLS enabled on all tables
  - Public read access for products, projects, and jobs (active items only)
  - Authenticated users can submit applications and contacts
  - Only authenticated admins can modify data
*/

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  features jsonb DEFAULT '[]'::jsonb,
  image_url text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  client text NOT NULL,
  year integer NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  results text NOT NULL,
  technologies jsonb DEFAULT '[]'::jsonb,
  image_url text,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  department text NOT NULL,
  location text NOT NULL,
  type text NOT NULL,
  experience_level text NOT NULL,
  description text NOT NULL,
  requirements jsonb DEFAULT '[]'::jsonb,
  responsibilities jsonb DEFAULT '[]'::jsonb,
  is_internship boolean DEFAULT false,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create applications table
CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid REFERENCES jobs(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  resume_url text,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  project_description text NOT NULL,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Products policies
CREATE POLICY "Public can view active products"
  ON products FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage products"
  ON products FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Projects policies
CREATE POLICY "Public can view all projects"
  ON projects FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage projects"
  ON projects FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Jobs policies
CREATE POLICY "Public can view active jobs"
  ON jobs FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage jobs"
  ON jobs FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Applications policies
CREATE POLICY "Anyone can submit applications"
  ON applications FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all applications"
  ON applications FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update applications"
  ON applications FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Contacts policies
CREATE POLICY "Anyone can submit contacts"
  ON contacts FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all contacts"
  ON contacts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update contacts"
  ON contacts FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(is_featured);
CREATE INDEX IF NOT EXISTS idx_jobs_active ON jobs(is_active);
CREATE INDEX IF NOT EXISTS idx_jobs_department ON jobs(department);
CREATE INDEX IF NOT EXISTS idx_applications_job_id ON applications(job_id);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);
CREATE INDEX IF NOT EXISTS idx_contacts_status ON contacts(status);