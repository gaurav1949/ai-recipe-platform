import { useState } from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Landing from './Pages/Landing'
import Auth from './Pages/Auth'
import RecipeDetails from './Pages/RecipeDetails'
import MyRecipes from './Pages/MyRecipes'
import MyPantry from './Pages/MyPantry'
import AiSuggestions from './Pages/AiSuggestions'
function App() {
  const router=createBrowserRouter([
      {
        path:'/',
        element:<Landing />
      },
      {
        path:'/auth',
        element:<Auth />
      },
      {
        path:'/recipe/:id',
        element:<RecipeDetails />
      },
      {
        path:'/myrecipes',
        element:<MyRecipes />
      },
      {
        path:'/mypantry',
        element:<MyPantry />
      },
      {
        path:'/aisuggestions',
        element:<AiSuggestions />
      }
  ])
  return (
    <RouterProvider router={router} />
  )
}

export default App
