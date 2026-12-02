# StudioSpace — Creative Studio Booking Platform

\<p align="center">
&#x20; \<strong>Discover. Explore. Book Creative Spaces.\</strong>
\</p>

\<p align="center">   A modern peer-to-peer marketplace connecting creators with professional creative spaces. \</p>

\<p align="center">   \<a href="[https://studiospace-client-five-mauve.vercel.app/](https://studiospace-client-five-mauve.vercel.app/)">Live Website\</a>   •   \<a href="[https://github.com/mbhnahid2024-dot/studiospace-client](https://github.com/mbhnahid2024-dot/studiospace-client)">Client Repository\</a>   •   \<a href="[https://github.com/mbhnahid2024-dot/studiospace-server](https://github.com/mbhnahid2024-dot/studiospace-server)">Server Repository\</a> \</p>

---

## About the Project

**StudioSpace** is a peer-to-peer creative workspace and production studio-sharing platform built for photographers, filmmakers, podcasters, musicians, and other creative professionals.

The platform allows studio owners to list their creative spaces and enables creators to discover, compare, and book suitable studios by the hour.

Whether someone needs a photography studio, film stage, podcast room, music recording suite, or art workshop, StudioSpace makes finding and reserving creative spaces easier.

## Live Project

**Live Website:** [https://studiospace-client-five-mauve.vercel.app/](https://studiospace-client-five-mauve.vercel.app/)

**Client GitHub Repository:** [https://github.com/mbhnahid2024-dot/studiospace-client](https://github.com/mbhnahid2024-dot/studiospace-client)

**Server GitHub Repository:** [https://github.com/mbhnahid2024-dot/studiospace-server](https://github.com/mbhnahid2024-dot/studiospace-server)

## Key Features

- **Studio Discovery:** Browse available creative spaces with studio information, pricing, ratings, and locations.
- **Advanced Search and Filtering:** Find studios using categories, locations, prices, capacity, and amenities.
- **User Authentication:** Secure registration and login using Better Auth, including social authentication.
- **Studio Management:** Authenticated hosts can create, update, and delete their own studio listings.
- **Studio Details:** View studio descriptions, image galleries, facilities, amenities, and host information.
- **Booking Management:** Submit booking requests, view booking history, and manage booking statuses.
- **Booking Protection:** Prevent conflicting confirmed reservations through server-side booking validation.
- **Image Upload:** Upload studio images and manage listing galleries.
- **Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.
- **Modern Notifications:** User-friendly toast notifications and confirmation dialogs.
- **Loading and Empty States:** Branded loading indicators and helpful empty-state messages.

## Studio Categories

1. Photo Studio
2. Film Stage
3. Podcast Lounge
4. Music Suite
5. Art Workshop

## Technology Stack

| Category              | Technologies                        |
| --------------------- | ----------------------------------- |
| Frontend Framework    | Next.js (App Router)                |
| UI Library            | React                               |
| Programming Language  | TypeScript                          |
| Styling               | Tailwind CSS                        |
| UI Components         | shadcn/ui                           |
| Authentication        | Better Auth                         |
| Database              | MongoDB Atlas (through Express API) |
| Backend Communication | REST API                            |
| Notifications         | Sonner / Toast Notifications        |
| Icons                 | Lucide React                        |
| Deployment            | Vercel                              |

## Application Pages

| Page            | Description                                    |
| --------------- | ---------------------------------------------- |
| `/`             | Homepage with hero slider and featured studios |
| `/studios`      | Explore and filter available studios           |
| `/studios/[id]` | Studio details and booking                     |
| `/login`        | User login                                     |
| `/register`     | User registration                              |
| `/dashboard`    | User dashboard                                 |
| `/add-studio`   | Create a studio listing                        |
| `/my-listings`  | Manage personal studio listings                |
| `/my-bookings`  | View and manage bookings                       |

*Private pages require authentication. Actual route names may vary according to the implemented application.*

## Authentication

StudioSpace uses Better Auth for user authentication.

Supported authentication features include:

- Email and password registration.
- Email and password login.
- Google authentication (when configured).
- GitHub authentication (when configured).
- Protected dashboard and studio management routes.
- Persistent authentication sessions.

## Local Installation and Setup

### Prerequisites

- Node.js 20 or later.
- npm.
- Git.
- Access to the StudioSpace server API.

### 1. Clone the repository

```bash
git clone https://github.com/mbhnahid2024-dot/studiospace-client.git

cd studiospace-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

Add the environment variables required by the client configuration. For example:

```env
# Backend API URL / proxy configuration
API_URL=http://localhost:8000

# Add other required public variables
# according to your project configuration.
```

Use the actual variable names required by your application's API proxy and authentication configuration.

### 4. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 5. Build for production

```bash
npm run build
```

### 6. Start production server

```bash
npm start
```

## Backend Integration

The frontend communicates with the StudioSpace Express REST API.

The backend manages:

- Studio listing operations.
- User authentication and authorization.
- Booking creation and management.
- Booking conflict validation.
- Image uploads.
- Database operations.

The frontend uses the Next.js API proxy for backend communication and authentication cookie handling.

## Examiner Testing

The examiner can:

1. Open the live website.
2. Register a new account.
3. Log in to StudioSpace.
4. Explore available studios.
5. Search and filter studio listings.
6. Open studio details.
7. Submit a booking request.
8. Access the dashboard.
9. Create a new studio listing.
10. Update or delete personal listings.
11. Review and manage booking requests.

**Test Account:**

- Email: `Add your examiner test email`
- Password: `Add your examiner test password`

Create a dedicated test account before submitting the project. Do not publish your personal account credentials.

## Deployment

The client application is deployed using Vercel.

**Production URL:**

[https://studiospace-client-five-mauve.vercel.app/](https://studiospace-client-five-mauve.vercel.app/)

## Project Structure

```text
studiospace-client/
│
├── public/
│   ├── images/
│   └── icons/
│
├── src/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── providers/
│   ├── services/
│   └── types/
│
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

*Folder names above represent the intended architectural organization; adjust them to match the actual repository.*

## Developer

**MD Belal Hossain Nahid**

GitHub: [https://github.com/mbhnahid2024-dot](https://github.com/mbhnahid2024-dot)

---

**StudioSpace — Find the right space. Create something extraordinary.**
