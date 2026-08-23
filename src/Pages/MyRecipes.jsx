import React, { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'
import { Bookmark, Search } from 'lucide-react'
import api from '@/lib/axios';
import { Badge } from "@/components/ui/badge"
import { Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@base-ui/react';
const MyRecipes = () => {
  const navigate = useNavigate();
  const [savedRecipe, setSavedRecipe] = useState([]);
  const[searchRecipe,setSearchRecipe]=useState("");
  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const response = await api.get('/myrecipes/');
        setSavedRecipe(response.data.recipes);
      }
      catch (error) {
        console.error("Failed to fetch saved recipes:", error)
      }
    }
    fetchSaved()
  }, [])
  const filteredRecipes=savedRecipe.filter((recipe)=>(
     recipe.name.toLowerCase().includes(searchRecipe.toLocaleLowerCase()) || recipe.cuisine.toLowerCase().includes(searchRecipe.toLocaleLowerCase())
     || recipe.category.toLowerCase().includes(searchRecipe.toLocaleLowerCase())
  ))
  return (
    <div className='flex flex-col min-h-screen gap-20'>
      <Navigation />
      <div className='flex justify-center items-center'>
        <div className='w-full md:max-w-6xl max-w-2xl  mx-auto space-y-6 md:px-3 px-6'>
          <div className=' flex items-center md:justify-between md:flex-row flex-col gap-5'>
            <div className='flex md:items-start items-center  gap-4 '>
              <Bookmark className='text-orange-600 font-bold w-12 h-12 md:w-[70px] md:h-[70px]' />
              <div className='flex flex-col'>
                <h1 className='font-bold md:text-4xl text-xl'>My Saved Recipes</h1>
                <span className='opacity-80 md:text-lg text-sm break-all'>Your Personalised Saved Recipe collection</span>
              </div>
            </div>
            <div className='flex rounded-full items-center w-full  md:max-w-2xl max-w-xl border-2 border-gray-400 md:p-2 gap-2 p-1'>
                <Search size={18} />
                <Input placeholder='Search Recipe' onChange={(e)=>{setSearchRecipe(e.target.value)}} className="w-full outline-none border-none"/>
            </div>
          </div>
          <div className='grid md:grid-cols-2 grid-cols-1 gap-4 '>
            {filteredRecipes.map((recipe) => (
              <div className='flex flex-row  shadow-xl border-2 border-gray-200 hover:border-orange-600 md:gap-4 gap-3' onClick={() => { navigate(`/recipe/${recipe.id}`) }}>
                <img src={recipe.image_url} className='md:h-full md:w-50 h-40 w-32 object-cover shrink-0' />
                <div className='flex flex-col space-y-2 '>
                  <div className='flex flex-wrap mt-2 gap-2'>
                    <Badge variant="outline" className="text-sm md:px-2 px-1 md:py-3 py-2 text-orange-600 border-orange-600">{recipe.cuisine}</Badge>
                    <Badge variant="outline" className="text-sm md:px-2 px-1 md:py-3 py-2 text-gray-600 border-gray-500">{recipe.category}</Badge>
                  </div>
                  <h1 className='text-2xl font-bold hover:text-orange-600'>{recipe.name}</h1>
                  <span className='text-sm line-clamp-3 text-gray-500'>{recipe.description}</span>
                  <div className='flex items-center gap-2 font-bold'>
                    <Clock size={14} className='text-gray-500 font-bold' />
                    <span className='text-gray-500 text-sm'>{recipe.cook_time} mins</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyRecipes