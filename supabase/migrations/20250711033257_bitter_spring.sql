/*
  # Seed Data for SkillConnect

  1. Sample Users
    - Creates 10+ diverse user profiles with realistic data
    
  2. Sample Skills
    - Creates 15+ skills across different categories
    - Mix of offers and requests
    
  3. Sample Connections
    - Creates realistic connections between users
    
  4. Sample Reviews
    - Creates 5+ reviews for completed connections
*/

-- Insert sample users
INSERT INTO users (id, email, name, bio, image_url) VALUES
  ('11111111-1111-1111-1111-111111111111', 'alice@example.com', 'Alice Johnson', 'Full-stack developer with 5+ years experience in React and Node.js. Love teaching and sharing knowledge!', 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('22222222-2222-2222-2222-222222222222', 'bob@example.com', 'Bob Smith', 'Graphic designer specializing in branding and UI/UX. Always eager to learn new technologies.', 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('33333333-3333-3333-3333-333333333333', 'carol@example.com', 'Carol Davis', 'Digital marketing expert with expertise in SEO and social media. Photographer in my spare time.', 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('44444444-4444-4444-4444-444444444444', 'david@example.com', 'David Wilson', 'Software engineer passionate about Python and machine learning. Love solving complex problems.', 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('55555555-5555-5555-5555-555555555555', 'emma@example.com', 'Emma Thompson', 'Business consultant with MBA background. Experienced in project management and team leadership.', 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('66666666-6666-6666-6666-666666666666', 'frank@example.com', 'Frank Miller', 'Professional chef and cooking instructor. Love sharing culinary skills and techniques.', 'https://images.pexels.com/photos/1484794/pexels-photo-1484794.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('77777777-7777-7777-7777-777777777777', 'grace@example.com', 'Grace Lee', 'Fitness trainer and yoga instructor. Passionate about health and wellness.', 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('88888888-8888-8888-8888-888888888888', 'henry@example.com', 'Henry Rodriguez', 'Musician and music producer. Play multiple instruments and teach music theory.', 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('99999999-9999-9999-9999-999999999999', 'ivy@example.com', 'Ivy Chen', 'Language teacher specializing in Mandarin and English. Love connecting with people from different cultures.', 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'jack@example.com', 'Jack Brown', 'Photographer and videographer. Specialize in portrait and event photography.', 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'kate@example.com', 'Kate Green', 'Interior designer with eye for modern aesthetics. Also skilled in home organization.', 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'liam@example.com', 'Liam Murphy', 'Carpenter and woodworker. Love creating beautiful furniture and teaching craftsmanship.', 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=400')
ON CONFLICT (id) DO NOTHING;

-- Insert sample skills
INSERT INTO skills (id, user_id, type, title, description, category, status) VALUES
  ('skill-001', '11111111-1111-1111-1111-111111111111', 'offer', 'React Development Tutoring', 'I can teach you React from basics to advanced concepts including hooks, context, and state management. Perfect for beginners and intermediate developers.', 'Programming & Development', 'active'),
  ('skill-002', '11111111-1111-1111-1111-111111111111', 'request', 'UI/UX Design Principles', 'Looking to learn modern UI/UX design principles and best practices. Interested in user research and design thinking methodologies.', 'Design & Creative', 'active'),
  ('skill-003', '22222222-2222-2222-2222-222222222222', 'offer', 'Logo Design & Branding', 'Professional logo design and brand identity creation. I can help you develop a complete brand package including style guides.', 'Design & Creative', 'active'),
  ('skill-004', '22222222-2222-2222-2222-222222222222', 'request', 'Web Development Basics', 'Want to learn HTML, CSS, and JavaScript fundamentals. Looking for patient instructor to guide me through the basics.', 'Programming & Development', 'active'),
  ('skill-005', '33333333-3333-3333-3333-333333333333', 'offer', 'SEO & Content Marketing', 'Comprehensive SEO strategy and content marketing. I can help improve your website ranking and create engaging content.', 'Marketing & Sales', 'active'),
  ('skill-006', '33333333-3333-3333-3333-333333333333', 'offer', 'Portrait Photography', 'Professional portrait photography techniques including lighting, composition, and post-processing using Adobe Lightroom.', 'Photography & Video', 'active'),
  ('skill-007', '44444444-4444-4444-4444-444444444444', 'offer', 'Python Programming', 'Python programming from beginner to advanced. Cover data structures, algorithms, and practical applications including web scraping and automation.', 'Programming & Development', 'active'),
  ('skill-008', '44444444-4444-4444-4444-444444444444', 'request', 'Public Speaking & Presentation', 'Looking to improve my public speaking skills and presentation techniques. Need help with confidence and stage presence.', 'Education & Training', 'active'),
  ('skill-009', '55555555-5555-5555-5555-555555555555', 'offer', 'Business Strategy & Planning', 'Business strategy development, market analysis, and business plan creation. Perfect for entrepreneurs and small business owners.', 'Business & Finance', 'active'),
  ('skill-010', '55555555-5555-5555-5555-555555555555', 'request', 'Digital Illustration', 'Want to learn digital illustration using tools like Procreate or Adobe Illustrator. Interested in character design and concept art.', 'Design & Creative', 'active'),
  ('skill-011', '66666666-6666-6666-6666-666666666666', 'offer', 'Cooking & Culinary Skills', 'Professional cooking techniques, knife skills, and recipe development. Specialize in Mediterranean and Italian cuisine.', 'Crafts & Hobbies', 'active'),
  ('skill-012', '77777777-7777-7777-7777-777777777777', 'offer', 'Yoga & Meditation', 'Beginner-friendly yoga sessions and meditation techniques. Focus on stress relief and mindfulness practices.', 'Health & Wellness', 'active'),
  ('skill-013', '77777777-7777-7777-7777-777777777777', 'request', 'Nutrition & Meal Planning', 'Looking to learn about proper nutrition and meal planning for fitness goals. Interested in healthy eating habits.', 'Health & Wellness', 'active'),
  ('skill-014', '88888888-8888-8888-8888-888888888888', 'offer', 'Guitar Lessons', 'Guitar lessons for all skill levels. Cover both acoustic and electric guitar, music theory, and songwriting basics.', 'Music & Arts', 'active'),
  ('skill-015', '88888888-8888-8888-8888-888888888888', 'request', 'Music Production Software', 'Want to learn music production using software like Ableton Live or Logic Pro. Interested in electronic music creation.', 'Music & Arts', 'active'),
  ('skill-016', '99999999-9999-9999-9999-999999999999', 'offer', 'Mandarin Language Teaching', 'Native Mandarin speaker offering language lessons. Cover speaking, reading, writing, and cultural aspects of Chinese language.', 'Language Learning', 'active'),
  ('skill-017', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'offer', 'Wedding Photography', 'Professional wedding and event photography. Specialized in candid moments and creative compositions.', 'Photography & Video', 'active'),
  ('skill-018', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'offer', 'Interior Design Consultation', 'Interior design consultation for homes and offices. Help with space planning, color schemes, and furniture selection.', 'Design & Creative', 'active'),
  ('skill-019', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'offer', 'Woodworking & Furniture Making', 'Traditional woodworking techniques and furniture making. From basic joinery to advanced cabinetry skills.', 'Crafts & Hobbies', 'active'),
  ('skill-020', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'request', 'Home Gardening', 'Want to learn organic gardening and sustainable growing practices. Interested in vegetable gardening and composting.', 'Home & Garden', 'active')
ON CONFLICT (id) DO NOTHING;

-- Insert sample connections
INSERT INTO connections (id, requester_id, provider_id, skill_id, status) VALUES
  ('conn-001', '22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'skill-001', 'completed'),
  ('conn-002', '44444444-4444-4444-4444-444444444444', '77777777-7777-7777-7777-777777777777', 'skill-012', 'completed'),
  ('conn-003', '55555555-5555-5555-5555-555555555555', '22222222-2222-2222-2222-222222222222', 'skill-003', 'accepted'),
  ('conn-004', '33333333-3333-3333-3333-333333333333', '44444444-4444-4444-4444-444444444444', 'skill-007', 'pending'),
  ('conn-005', '77777777-7777-7777-7777-777777777777', '66666666-6666-6666-6666-666666666666', 'skill-011', 'completed'),
  ('conn-006', '88888888-8888-8888-8888-888888888888', '55555555-5555-5555-5555-555555555555', 'skill-009', 'accepted'),
  ('conn-007', '99999999-9999-9999-9999-999999999999', '88888888-8888-8888-8888-888888888888', 'skill-014', 'completed')
ON CONFLICT (id) DO NOTHING;

-- Insert sample reviews
INSERT INTO reviews (id, connection_id, reviewer_id, rating, comment) VALUES
  ('rev-001', 'conn-001', '22222222-2222-2222-2222-222222222222', 5, 'Alice is an excellent React instructor! She explained complex concepts clearly and provided practical examples. Highly recommended for anyone wanting to learn React.'),
  ('rev-002', 'conn-002', '44444444-4444-4444-4444-444444444444', 5, 'Grace''s yoga sessions were exactly what I needed. She created a welcoming environment and helped me develop a consistent practice. Very professional and patient.'),
  ('rev-003', 'conn-005', '77777777-7777-7777-7777-777777777777', 4, 'Frank taught me some amazing cooking techniques! His Italian recipes are delicious and he made the learning process really enjoyable. Would definitely recommend.'),
  ('rev-004', 'conn-007', '99999999-9999-9999-9999-999999999999', 5, 'Henry is a fantastic guitar teacher. He adapted his teaching style to my learning pace and made music theory easy to understand. Great experience overall!'),
  ('rev-005', 'conn-001', '11111111-1111-1111-1111-111111111111', 5, 'Bob was a great student - came prepared, asked thoughtful questions, and really applied what he learned. It was a pleasure teaching him React!')
ON CONFLICT (id) DO NOTHING;