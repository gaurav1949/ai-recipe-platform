import api from '@/lib/axios';
import { Button } from '@base-ui/react';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Apple, ArrowLeft, Droplet, Drumstick, Flame, Wheat } from 'lucide-react';
import { Badge } from "@/components/ui/badge"
import { Clock } from 'lucide-react';
import { ChefHat } from 'lucide-react';
import { ListCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import PdfDownload from '@/components/PdfDownload';
import { PDFDownloadLink } from '@react-pdf/renderer';

const RecipeDetails = () => {
  const [savedRecipe, setSavedRecipe] = useState(false);
  const [recipe, setRecipe] = useState(null);
  const { id } = useParams();
  useEffect(() => {
    const fetchRecipe = async () => {
      const response = await api.get(`/recipes/${id}`)
      setRecipe(response.data.recipes);
    }
    fetchRecipe();
  }, [id])

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const response = await api.get('/myrecipes/');
        const isSaved = response.data.recipes.some((r) => String(r.id) === String(id));
        setSavedRecipe(isSaved);
      }
      catch (error) {
        console.error("Failed to fetch saved recipes:", error)
      }
    }
    fetchSaved()
  }, [id])

  const handleSave = async () => {
    try {
      await api.post(`/myrecipes/${id}`);
      setSavedRecipe(true);
    }
    catch (error) {
      console.log(error);
    }
  }

  if (!recipe) {
    return <div>Loading recipe...</div>;
  }
  return (
    <div className='flex flex-col space-y-5 min-h-screen'>
      <Navigation />
      <div className='mt-10 space-y-4 flex flex-col'>
        <div className='flex justify-center items-center'>
          <div className='w-full max-w-6xl mx-auto'>
            <Link to='/'>
              <Button className="bg-transparent gap-2 flex items-center">
                <ArrowLeft color='gray' size={18} />
                <span className=' text-gray-500 font-semibold text-lg'>Back to Main</span>
              </Button>
            </Link>
          </div>
        </div>
        <div className='flex justify-center items-center flex-col'>
          <div className='w-full max-w-6xl  mx-auto shadow-xl border-2 border-gray-300 md:p-7 p-4 flex flex-col gap-3'>
            <img src={recipe.image_url} className='w-full md:h-96 h-72 object-cover' />
            <div className='flex flex-row items-center gap-3'>
              <Badge variant="outline" className="text-orange-600 border border-orange-600 text-base px-2 py-3">{recipe.cuisine}</Badge>
              <Badge variant="outline" className="text-base px-2 py-3 border-2 text-gray-500">{recipe.category}</Badge>
            </div>
            <h1 className='font-bold md:text-5xl text-3xl'>{recipe.name}</h1>
            <div className='text-gray-500'>{recipe.description}</div>
            <div className='flex items-center gap-2'>
              <Clock className='text-orange-600' size={18} />
              <span className='text-gray-500 font-semibold'>{recipe.cook_time} mins total</span>
            </div>
            <div className='flex items-center gap-3'>
              {savedRecipe ? <Button className="bg-green-600 text-white rounded-full w-34 text-lg h-9 font-bold">Saved</Button>
                : <Button variant='outline' onClick={handleSave} className="text-orange-600 border border-orange-600 hover:bg-orange-600 hover:text-white rounded-full w-36 h-9 font-bold">Save Recipe</Button>
              }
              <PDFDownloadLink document={<PdfDownload recipe={recipe} />} fileName={`${recipe.name}.pdf`}>
                <Button variant='outline' className="text-orange-600 border border-orange-600 hover:bg-orange-600 hover:text-white rounded-full w-36 h-9  font-bold">Download PDF</Button>
              </PDFDownloadLink>

            </div>
          </div>
        </div>
        <div className='w-full max-w-6xl  mx-auto '>
          <div className='grid md:grid-cols-2 gap-3 grid-cols-1'>
            <div className='border-2 border-gray-300  md:px-7 px-3 py-3 md:py-3 shadow-xl gap-4' >
              <div className='flex flex-row items-center gap-2'>
                <ChefHat className='text-orange-600 md:h-5 md:w-5 h-4 w-4' />
                <span className='font-bold md:text-xl text-base'>Ingredients</span>
              </div>
              <div className='flex flex-col space-y-3'>
                <ul className="grid grid-cols-1 md:gap-x-6 md:grid-cols-2">
                  {recipe.ingredients.map((item, index) => (
                    <li
                      key={index}
                      className="group flex items-start gap-3 border-b border-gray-100 py-3 first:pt-0"
                    >

                      <span className="mt-2 flex h-2 w-2 shrink-0 rounded-full bg-orange-500 transition-transform group-hover:scale-125" />
                      <span className="text-[15px] leading-6 text-gray-700">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className=' border-2 border-gray-300 shadow-xl md:px-7 md:py-3 px-3 py-4 md:gap-4 gap-6'>
              <div className='flex items-center gap-2'>
                <ListCheck className='text-orange-600 md:h-5 md:w-5 h-4 w-4' />
                <span className='font-bold md:text-xl text-base'>Step by Step Instructions</span>
              </div>
              <div className='flex flex-col md:space-y-3'>
                <ul className='space-y-6'>
                  {recipe.instructions.map((item, index) => (
                    <li key={index} className='flex md:items-center items-start md:space-x-4 space-x-3'>
                      <div className='h-9 w-9 shrink-0 bg-orange-600 text-white text-center flex justify-center items-center'>
                        <span className='text-white text-center font-bold'>{index + 1}</span>
                      </div>

                      <span className='md:text-[15px] text-sm md:p-3 text-gray-700'>
                        {item}
                      </span>


                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='w-full max-w-6xl mx-auto'>
        <div className='w-full border-2 border-gray-300 shadow-xl px-7 py-3 space-y-4'>
          <div className='flex flex-col justify-center items-center'>
            <div className='flex items-center justify-center gap-2'>
              <Apple className='text-orange-600' size={20} />
              <span className='font-bold text-xl'>Nutrition Information</span>
            </div>
            <span className='text-lg text-gray-600'>Per Serving</span>
          </div>
          <div className='grid md:grid-cols-4 grid-cols-2 gap-6'>
            {Object.entries(recipe.nutrition).map(([key, value]) => (
              <div key={key} className='flex items-center gap-2 flex-col'>
                {key === "fat" && <Droplet size={20} className='text-orange-600' />}
                {key === "carbs" && <Wheat size={20} className='text-orange-600' />}
                {key === "protein" && <Drumstick size={20} className='text-orange-600' />}
                {key === "calories" && <Flame size={20} className='text-orange-600' />}
                <span className='font-semibold capitalize'>{key}</span>
                <span className='text-gray-600'>{value}</span>
              </div>
            ))}

          </div>
        </div>
      </div>
    </div>
  )
}

export default RecipeDetails;