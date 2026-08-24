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
