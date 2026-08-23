import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from './ui/button'
import { ChefHat } from 'lucide-react'
import { Input } from './ui/input'
import { WandSparkles } from 'lucide-react'
import { ScaleLoader } from 'react-spinners'
import api from '@/lib/axios'
import { useNavigate } from 'react-router-dom'
const RecipeGenerate = () => {
    const [recipeName, setRecipeName] = useState("");
    const [errors, setErrors] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate=useNavigate();
    const handleGenerate = async() => {
        let Newerror = {};
        if (!recipeName) {
            Newerror.recipeName = "Recipe Name is required!";
        }
        if (Object.keys(Newerror).length > 0) {
            setErrors(Newerror);
            return;
        }
        setErrors("");
        setLoading(true);
        try{
           const response=await api.post('/recipes/',{name:recipeName});
           const recipeId=response.data.recipes.id;
           navigate(`/recipe/${recipeId}`);
        }
        catch(error){
            console.error(error);
        }
        finally{
            setLoading(false);
        }
    }
    return loading ? (
        <div className='fixed inset-0 bg-white flex justify-center items-center z-50 flex-col space-y-2'>
            <span className='text-3xl font-bold'>Preparing Your Recipe</span>
            <span className='opacity-60 text-lg'>Our AI Chef is working on <span className='text-orange-600 font-bold'>{recipeName}</span></span>
            <ScaleLoader color='#ea580c' height={40} width={20} />
        </div >
    ) : (
        <div>
            <Dialog>
                <DialogTrigger>
                    <Button className='flex items-center gap-2 bg-transparent hover:bg-transparent cursor-pointer' >
                        <ChefHat className='text-gray-600 text-2xl font-semibold' />
                        <span className='text-gray-600 font-semibold text-lg'>How to Cook?</span>
                    </Button>
                </DialogTrigger>
                <DialogContent className="w-full max-w-sm md:max-w-lg">
                    <DialogHeader className="space-y-3">
                        <DialogTitle className='text-lg font-semibold'>Create Your Recipe</DialogTitle>

                        <Input value={recipeName} onChange={(e) => { setRecipeName(e.target.value) }} className="w-full text-black p-4 text-base" placeholder="Enter Recipe Name" />
                        {errors.recipeName && (<p className='text-sm text-red-600'>{errors.recipeName}</p>)}
                        <Button type="submit" className="w-full rounded-lg text-orange-600 bg-transparent border border-orange-600 hover:bg-orange-600 hover:text-white text-lg gap-4" onClick={handleGenerate} >
                            <WandSparkles color='orange' />
                            <span>Generate Recipe</span>
                        </Button>

                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default RecipeGenerate