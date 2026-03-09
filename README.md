# Applet - Social Media Platform

Applet is a modern, easy-to-use social media platform built with Next.js, React Three Fiber, and Supabase. Connect with friends, share your thoughts, and explore amazing content in a simple and intuitive interface.

## Features

### ✨ Core Features
- **3D Login Page** - Morphing geometric 3D background with interactive animations using React Three Fiber
- **User Authentication** - Secure sign-up and login with Supabase Auth
- **Feed** - View posts from users you follow with likes and comments
- **Stories** - Share temporary content that expires after 24 hours
- **User Profiles** - Customize your profile with bio and avatar
- **Follow System** - Follow and unfollow users to customize your feed
- **Direct Messaging** - Send private messages to other users in real-time
- **Notifications** - Get notified when people interact with your content
- **Dark Vibrant Theme** - Modern dark theme with pink, cyan, and yellow accent colors

### 🎨 Design
- Clean and intuitive interface optimized for simplicity
- Dark vibrant color scheme with glassmorphism effects
- Responsive design that works on all devices
- Smooth animations and transitions

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **3D Graphics**: React Three Fiber, Three.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS v4, custom CSS animations
- **Deployment**: Vercel

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd applet
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables by adding them in the Vercel project settings:
   - `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
   - `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key

4. Run the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
applet/
├── app/
│   ├── auth/
│   │   ├── login/page.tsx          # Login page with 3D background
│   │   ├── sign-up/page.tsx        # Sign-up page
│   │   ├── callback/route.ts       # Auth callback handler
│   │   └── ...
│   ├── dashboard/
│   │   ├── layout.tsx              # Dashboard layout with navigation
│   │   ├── page.tsx                # Feed page
│   │   ├── profile/page.tsx        # User profile page
│   │   ├── messages/page.tsx       # Direct messaging
│   │   └── explore/page.tsx        # Explore posts
│   ├── api/
│   │   ├── posts/route.ts          # Posts API
│   │   ├── likes/route.ts          # Likes API
│   │   └── notifications/route.ts  # Notifications API
│   ├── globals.css                 # Global styles and theme
│   └── layout.tsx                  # Root layout
├── components/
│   ├── 3d-morphing-background.tsx # 3D morphing shapes component
│   ├── login-form.tsx              # Login form component
│   ├── signup-form.tsx             # Sign-up form component
│   ├── notifications-bell.tsx      # Notifications dropdown
│   └── ui/                         # shadcn/ui components
├── lib/
│   └── supabase/
│       ├── client.ts               # Supabase client setup
│       ├── server.ts               # Supabase server setup
│       └── proxy.ts                # Supabase proxy for middleware
├── middleware.ts                   # Next.js middleware for auth
└── scripts/
    ├── setup-db.js                 # Database setup script
    └── *.sql                       # Database migrations
```

## Database Schema

### Tables
- **profiles** - User profiles with username, bio, and avatar
- **posts** - User posts with content and images
- **stories** - Temporary stories that expire after 24 hours
- **comments** - Comments on posts
- **likes** - Post likes
- **followers** - Following relationships
- **messages** - Direct messages between users
- **notifications** - Activity notifications

All tables have Row Level Security (RLS) policies enabled for data protection.

## Key Pages

### Home (`/`)
Landing page with feature overview and CTA buttons

### Login (`/auth/login`)
Sign in with email and password. Features a morphing 3D background with accent colors.

### Sign Up (`/auth/sign-up`)
Create a new account with email, password, and profile details.

### Dashboard (`/dashboard`)
Main feed showing posts from followed users. Create new posts and interact with content.

### Explore (`/dashboard/explore`)
Discover posts across the platform with search functionality.

### Profile (`/dashboard/profile`)
View and edit user profile, see follower/following count, and manage posts.

### Messages (`/dashboard/messages`)
Real-time direct messaging with other users.

## API Routes

- `GET /api/posts` - Fetch all posts
- `POST /api/posts` - Create a new post
- `POST /api/likes` - Like/unlike a post
- `GET /api/notifications` - Fetch user notifications
- `POST /api/notifications` - Create notification
- `PUT /api/notifications` - Mark notification as read

## Color Theme

The app uses a dark vibrant theme with carefully selected accent colors:

- **Background**: `#0f0f0f` (Deep black)
- **Primary**: `#ec4899` (Hot pink)
- **Secondary**: `#06b6d4` (Cyan)
- **Accent**: `#fbbf24` (Yellow)
- **Muted**: `#2d2d2d` (Dark gray)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Performance

- Optimized with Next.js Image and lazy loading
- Server-side rendering for faster initial load
- Real-time updates with Supabase subscriptions
- Efficient state management with React hooks

## Security

- Row Level Security (RLS) on all database tables
- Password hashing with Supabase Auth
- HTTPS-only connections
- Email verification for new accounts
- Protected API routes

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project as a template for your own social media platform.

## Support

For support, please open an issue on the repository or contact the development team.

---

Built with ❤️ using Next.js and Supabase
