# AI Recipe Platform

An AI-powered recipe application that helps users generate recipes, manage a personal pantry, receive ingredient-based meal suggestions, save favourite recipes, and export recipes as PDFs.

## Features
- Secure user registration, login, logout, and protected routes with JWT authentication.
- AI recipe generation with ingredients, cooking instructions, nutrition, cuisine, category, and cook time.
- Fast recipe images from Unsplash.
- Personal pantry management: add, list, and remove available ingredients.
- AI pantry suggestions that recommend recipes based on the user's available ingredients and identify missing items.
- Save recipes to a personal collection.
- Search saved recipes by name.
- Download recipe details as a PDF.
- Responsive React user interface with loading and error states.

## Tech Stack

### Frontend
- **React.js**
- **Vite**
- **React Router**
- **Tailwind CSS**
- **shadcn/ui**
- **Lucide React**
- **Axios**
  
### Backend
- **Node.js**
- **Express.js**
- **JWT (JSON Web Token)**

### Database & Storage
- **PostgreSQL**

### AI
- **Google Gemini API**
- **Groq API**

## API Overview

Endpoint | Purpose |


An AI-powered recipe application that helps users generate recipes, manage a personal pantry, receive ingredient-based meal suggestions, save favourite recipes, and export recipes as PDFs.

## Features

- Secure user registration, login, logout, and protected routes with JWT authentication.
- AI recipe generation with ingredients, cooking instructions, nutrition, cuisine, category, and cook time.
- Fast recipe images from Unsplash.
- Personal pantry management: add, list, and remove available ingredients.
- AI pantry suggestions that recommend recipes based on the user's available ingredients and identify missing items.
- Save recipes to a personal collection.
- Search saved recipes by name.
- Download recipe details as a PDF.
- Responsive React user interface with loading and error states.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Tailwind CSS, shadcn/ui, Axios |
| Backend | Node.js, Express, JWT, bcrypt |
| Database | PostgreSQL |
| AI | Google Gemini for recipe generation, Groq for pantry suggestions |
| Images | Unsplash API |
| PDF | `@react-pdf/renderer` |

## Project Structure

```text
ai-recipe-platform/
├── src/                 # React frontend
├── public/              # Static assets
├── Server/
│   ├── controllers/     # Request handlers
│   ├── routes/          # API routes
│   ├── services/        # Gemini, Groq, and Unsplash integrations
│   ├── middlewares/     # Authentication middleware
│   └── db/              # PostgreSQL pool configuration
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- PostgreSQL
- API keys for Google Gemini, Groq, and Unsplash

### 1. Clone the repository

```bash
git clone https://github.com/gaurav1949/ai-recipe-platform.git
cd ai-recipe-platform
```

### 2. Install dependencies

Install frontend dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd Server
npm install
```

### 3. Configure environment variables

Create `Server/.env` and add your own keys. Never commit this file.

```env
JWT_SECRET=replace_with_a_long_random_secret
GEMINI_API_KEY=your_gemini_api_key
UNSPLASH_KEY=your_unsplash_access_key
groq_api_key=your_groq_api_key
```

Configure your local PostgreSQL connection in `Server/db/pool.js`, then create the database tables required for users, recipes, pantry items, and saved collections.

### 4. Run the application

Start the backend from the `Server` directory:

```bash
node index.js
```

In a second terminal, start the frontend from the project root:

```bash
npm run dev
```

The frontend runs on the Vite URL shown in the terminal. The Express API runs on `http://localhost:5000`.

## API Overview

| Endpoint | Purpose |
>>>>>>> 2930ec8 (Configure production start script)
| --- | --- |
| `POST /api/auth/register` | Create an account |
| `POST /api/auth/login` | Sign in and receive authentication cookie |
| `POST /api/recipes` | Generate and save an AI recipe |
| `GET /api/recipes` | Get recipes for the authenticated user |
| `POST /api/mypantry` | Add an ingredient to the pantry |
| `GET /api/mypantry` | View pantry items |
| `GET /api/mypantry/suggestions` | Get AI suggestions from pantry ingredients |
| `POST /api/myrecipes/:recipe_id` | Save a recipe to a collection |

| `GET /api/myrecipes` | View saved recipes

## Future Improvements
- Add dietary preferences, allergy filters, and nutrition targets.
- Add Recipe Analytics based on cuisine,category.
- Deploy the frontend and backend with environment variables configured in the hosting platform.
(https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

| `GET /api/myrecipes` | View saved recipes |

## Security Notes

- Keep API keys and database credentials in `Server/.env` only.
- Do not commit `.env` files to GitHub.
- Remove debug statements that print secrets, such as `console.log(process.env.JWT_SECRET)`.
- Use strong PostgreSQL credentials before deploying.

## Future Improvements

- Add database migrations and a schema file for one-command setup.
- Add dietary preferences, allergy filters, and nutrition targets.
- Add weekly meal planning and automated shopping lists.
- Deploy the frontend and backend with environment variables configured in the hosting platform.

## Author

**Gaurav**

GitHub: [@gaurav1949](https://github.com/gaurav1949)
>>>>>>> 2930ec8 (Configure production start script)
