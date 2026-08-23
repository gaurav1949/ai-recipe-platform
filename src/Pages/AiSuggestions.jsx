import api from '@/lib/axios';
import React, { useEffect, useState } from 'react'
import { ScaleLoader } from 'react-spinners';
import Navigation from '@/components/Navigation';
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Clock, CookingPot } from 'lucide-react';
import { Button } from '@base-ui/react';
import { Link, useNavigate } from 'react-router-dom';
const AiSuggestions = () => {
    const [suggestion, setSuggestion] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    useEffect(() => {
        const fetchSuggestions = async () => {
            setLoading(true);
            try {
                const response = await api.get('/mypantry/suggestions');
                setSuggestion(response.data.suggestions);
            }
            catch (error) {
                console.log(error);
            }
            finally {
                setLoading(false);
            }
        }
        fetchSuggestions()
    }

        , [])

    const handleGenerateRecipe = async (name) => {
        setLoading(true);
        try {
            const response = await api.post('/recipes/', { name: name });
            const responseId = response.data.recipes.id;
            navigate(`/recipe/${responseId}`)
        }
        catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false);
        }
    }

    if (loading) {
        return <div className='fixed inset-0 flex justify-center items-center'><ScaleLoader color='#ea580c' height={40} width={20} /></div>
    }
    return (
        <div className='flex flex-col min-h-screen space-y-10'>
            <Navigation />
            <div className='flex justify-center items-center'>
                <div className='w-full max-w-6xl md:px-2 px-3 mx-auto space-y-6'>
                    <Link to='/mypantry'>
                        <div className='flex items-center gap-2 cursor-pointer'>
                            <ArrowLeft size={18} className='text-gray-500' />
                            <span className='text-lg text-gray-500 font-semibold'>Back to My Pantry</span>
                        </div>
                    </Link>
                    <div className='flex items-center gap-4 mt-4'>
                        <CookingPot size={50} className='text-green-600' />
                        <span className='md:text-4xl text-2xl font-bold'>AI Recipe Suggestions</span>
                    </div>
                    <div className='grid md:grid-cols-2 grid-cols-1 gap-6'>
                        {suggestion.map((item) => (
                            <div className='p-4 border border-gray-300 shadow-xl'>
                                <div className='flex flex-col gap-2'>
                                    <div className='flex flex-row gap-2'>
                                        <Badge variant='outline' className="text-orange-600 text-base px-2 py-3 border border-orange-600">{item.cuisine}</Badge>
                                        <Badge variant='outline' className="border text-base px-2 py-3  border-gray-400">{item.category}</Badge>
                                    </div>
                                    <span className='text-2xl font-bold'>{item.name}</span>
                                    <span className='text-base line-clamp-3 text-gray-500'>{item.description}</span>
                                    <div className='flex items-center gap-2'>
                                        <Clock size={14} className='text-gray-500' />
                                        <span className='text-gray-500 text-sm'>{item.cook_time}mins</span>
                                    </div>
                                    <div className='p-4 mt-2 space-y-3 flex flex-col bg-orange-100 text-orange-700 '>
                                        <span className='text-xl font-semibold'>You'll Need:</span>
                                        <div className='flex flex-row gap-2 flex-wrap'>
                                            {item.missing_ingredients.map((ingredient) => (
                                                <Badge variant='outline' className="bg-white text-base text-orange-600 px-2 py-3">{ingredient}</Badge>

                                            ))}
                                        </div>
                                    </div>
                                    <Button onClick={() => { handleGenerateRecipe(item.name) }} className="bg-green-500 text-white rounded-lg text-lg h-8 mt-3 cursor-pointer">View Full Recipe</Button>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </div>
    )
}

export default AiSuggestions;