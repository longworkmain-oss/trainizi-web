-- ─── Courses ──────────────────────────────────────────────────────────────────
INSERT INTO courses (id, title, description, duration, level, category) VALUES
('course-1', 'HTML & CSS Fundamentals',
 'Build your first web pages using HTML structure and CSS styling. Learn how browsers render content and how to control layout with Flexbox.',
 '3h 00m', 'beginner', 'Frontend'),

('course-2', 'JavaScript Basics',
 'Learn the programming language of the web: variables, functions, arrays, objects, and DOM manipulation. Build interactive UI without any framework.',
 '4h 30m', 'beginner', 'Language'),

('course-3', 'React Fundamentals',
 'Understand how React builds UIs from components. Covers props, state, useEffect, and how to fetch data from an API.',
 '5h 00m', 'intermediate', 'Frontend'),

('course-4', 'TypeScript for JavaScript Developers',
 'Add type safety to your JavaScript. Learn interfaces, union types, generics, and how TypeScript catches bugs before you run the code.',
 '3h 30m', 'intermediate', 'Language'),

('course-5', 'REST APIs with Node.js and Express',
 'Build your first backend: routing, middleware, request validation, and error handling. Connect to a PostgreSQL database with real SQL queries.',
 '5h 30m', 'intermediate', 'Backend'),

('course-6', 'PostgreSQL and SQL Fundamentals',
 'Write SELECT, INSERT, UPDATE, DELETE, and JOIN queries. Understand tables, primary keys, foreign keys, and why data needs relational structure.',
 '4h 00m', 'beginner', 'Database');

-- ─── Lessons ──────────────────────────────────────────────────────────────────
INSERT INTO lessons (id, course_id, title, order_index, duration) VALUES
-- Course 1: HTML & CSS
('lesson-1-1', 'course-1', 'How browsers render HTML', 1, '25m'),
('lesson-1-2', 'course-1', 'CSS selectors and the box model', 2, '30m'),
('lesson-1-3', 'course-1', 'Flexbox layout', 3, '40m'),
('lesson-1-4', 'course-1', 'Build a responsive card grid', 4, '45m'),

-- Course 2: JavaScript
('lesson-2-1', 'course-2', 'Variables, types, and operators', 1, '30m'),
('lesson-2-2', 'course-2', 'Functions and scope', 2, '35m'),
('lesson-2-3', 'course-2', 'Arrays and objects', 3, '40m'),
('lesson-2-4', 'course-2', 'The DOM and event listeners', 4, '35m'),
('lesson-2-5', 'course-2', 'Async JavaScript: fetch and promises', 5, '40m'),

-- Course 3: React
('lesson-3-1', 'course-3', 'Components and JSX', 1, '30m'),
('lesson-3-2', 'course-3', 'Props and component composition', 2, '35m'),
('lesson-3-3', 'course-3', 'State with useState', 3, '40m'),
('lesson-3-4', 'course-3', 'Side effects with useEffect', 4, '45m'),
('lesson-3-5', 'course-3', 'Fetching data and loading states', 5, '50m'),

-- Course 4: TypeScript
('lesson-4-1', 'course-4', 'Types and type inference', 1, '25m'),
('lesson-4-2', 'course-4', 'Interfaces and type aliases', 2, '30m'),
('lesson-4-3', 'course-4', 'Union types and optional fields', 3, '35m'),
('lesson-4-4', 'course-4', 'TypeScript with React components', 4, '40m'),

-- Course 5: REST APIs
('lesson-5-1', 'course-5', 'How HTTP works: methods and status codes', 1, '30m'),
('lesson-5-2', 'course-5', 'Express routing and middleware', 2, '40m'),
('lesson-5-3', 'course-5', 'Request validation and error handling', 3, '45m'),
('lesson-5-4', 'course-5', 'Connecting to PostgreSQL with node-postgres', 4, '50m'),
('lesson-5-5', 'course-5', 'Building a full CRUD API', 5, '55m'),

-- Course 6: PostgreSQL
('lesson-6-1', 'course-6', 'Tables, rows, and columns', 1, '30m'),
('lesson-6-2', 'course-6', 'SELECT, WHERE, and ORDER BY', 2, '35m'),
('lesson-6-3', 'course-6', 'INSERT, UPDATE, DELETE', 3, '35m'),
('lesson-6-4', 'course-6', 'JOINs and foreign keys', 4, '40m');
