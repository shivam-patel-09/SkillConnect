# SkillConnect

A community-driven skill exchange platform built with React, TypeScript, and Supabase. Connect with skilled individuals, share knowledge, and learn new skills in a secure and user-friendly environment.

## 🌟 Features

- **User Authentication**: Secure email/password authentication
- **Profile Management**: Complete user profiles with bio and profile images
- **Skill Exchange**: Post skill offers and requests across multiple categories
- **Connection System**: Connect with other users and manage skill exchanges
- **Rating & Reviews**: Rate and review completed skill exchanges
- **Search & Filter**: Advanced search and filtering capabilities
- **Responsive Design**: Mobile-first design that works on all devices
- **Real-time Updates**: Live updates using Supabase real-time features

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Bootstrap 5** for UI components
- **Vite** for build tooling
- **CSS3** with custom animations and responsive design

### Backend
- **Supabase** for database and authentication
- **PostgreSQL** database with Row Level Security
- **Real-time subscriptions** for live updates

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/skillconnect.git
   cd skillconnect
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Get your project URL and anon key
   - Create a `.env` file in the root directory:
     ```
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

4. **Run database migrations**
   - Copy the SQL from `supabase/migrations/` files
   - Run them in your Supabase SQL editor in order

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Navigate to `http://localhost:5173`

## 📊 Database Schema

### Users Table
- `id` - UUID primary key
- `email` - User email (unique)
- `name` - User's full name
- `bio` - User biography
- `image_url` - Profile image URL
- `created_at` - Timestamp

### Skills Table
- `id` - UUID primary key
- `user_id` - Reference to users table
- `type` - 'offer' or 'request'
- `title` - Skill title
- `description` - Detailed description
- `category` - Skill category
- `status` - 'active' or 'inactive'
- `created_at` - Timestamp

### Connections Table
- `id` - UUID primary key
- `requester_id` - User requesting the skill
- `provider_id` - User providing the skill
- `skill_id` - Reference to skills table
- `status` - 'pending', 'accepted', 'rejected', 'completed'
- `created_at` - Timestamp

### Reviews Table
- `id` - UUID primary key
- `connection_id` - Reference to connections table
- `reviewer_id` - User leaving the review
- `rating` - 1-5 star rating
- `comment` - Review comment
- `created_at` - Timestamp

## 🔐 Security Features

- **Row Level Security (RLS)** enabled on all tables
- **Authentication required** for all protected routes
- **Data validation** on both client and server side
- **Secure API endpoints** with proper authorization
- **Input sanitization** to prevent XSS attacks

## 📱 Responsive Design

The application is built with a mobile-first approach and includes:
- **Breakpoints**: 320px, 768px, 1024px
- **Flexible layouts** that adapt to screen size
- **Touch-friendly interfaces** for mobile devices
- **Optimized images** for different screen densities

## 🎨 UI/UX Features

- **Clean, modern design** with attention to detail
- **Smooth animations** and micro-interactions
- **Intuitive navigation** with clear visual hierarchy
- **Accessibility compliant** (WCAG 2.1)
- **Loading states** for better user experience
- **Error handling** with user-friendly messages

## 📈 Performance Optimizations

- **Code splitting** for reduced bundle size
- **Lazy loading** of components and images
- **Optimized images** with proper formats and sizes
- **Caching strategies** for API responses
- **Minified assets** for production builds

## 🧪 Testing

### Running Tests
```bash
npm run test
```

### Test Coverage
- Unit tests for utility functions
- Integration tests for API services
- Component tests for UI interactions
- End-to-end tests for critical user flows

## 🚀 Deployment

### Building for Production
```bash
npm run build
```

### Deployment Options
- **Netlify** (recommended)
- **Vercel**
- **GitHub Pages**
- **AWS S3 + CloudFront**

### Environment Variables
Make sure to set these in your deployment platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 📚 API Documentation

### Authentication Endpoints
- `POST /auth/signup` - Register new user
- `POST /auth/signin` - User login
- `POST /auth/signout` - User logout
- `GET /auth/user` - Get current user

### Skills Endpoints
- `GET /api/skills` - Get all skills with filters
- `POST /api/skills` - Create new skill
- `PUT /api/skills/:id` - Update skill
- `DELETE /api/skills/:id` - Delete skill

### Connections Endpoints
- `GET /api/connections` - Get user connections
- `POST /api/connections` - Create connection request
- `PUT /api/connections/:id` - Update connection status

### Reviews Endpoints
- `GET /api/reviews` - Get reviews
- `POST /api/reviews` - Create review

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write tests for new features
- Use semantic commit messages
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check this README and inline code comments
- **Issues**: Create an issue on GitHub
- **Community**: Join our Discord server
- **Email**: support@skillconnect.app

## 🔄 Changelog

### v1.0.0
- Initial release with core features
- User authentication and profiles
- Skill posting and browsing
- Connection system
- Rating and reviews
- Responsive design
- Database migrations and seed data

## 🎯 Roadmap

### Upcoming Features
- [ ] In-app messaging system
- [ ] Video call integration
- [ ] Skill verification system
- [ ] Advanced search with AI
- [ ] Mobile app (React Native)
- [ ] Push notifications
- [ ] Analytics dashboard
- [ ] Payment integration for premium skills

### Performance Improvements
- [ ] Service worker for offline functionality
- [ ] Advanced caching strategies
- [ ] Image optimization pipeline
- [ ] Bundle size optimization

---

Built with ❤️ by the SkillConnect team