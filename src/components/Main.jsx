import React from 'react'
import { Button } from './ui/button'
import { ArrowRight } from 'lucide-react'
import cover from "../assets/cover.jpg"
import { Link } from 'react-router-dom'
const Main = () => {
    return (
        <div className='flex justify-center items-center'>
            <div className='w-full md:max-w-6xl max-w-4xl px-2 mx-auto'>
                <div className='flex justify-around items-center'>
                    <div className='flex flex-col space-y-4'>
                        <h1 className='font-semibold md:text-8xl text-4xl text-black'>
                            Turn your <br /> <span className='italic underline decoration-4 decoration-orange-500'>leftover</span> into<br /> masterpieces.
                        </h1>
                        <h2 className='md:text-xl text-sm text-gray-500'>Get Recipes ready within seconds with just one Keyword <br /> Save Money, Save Time, reduce waste <br/> and eat better tonight</h2>
                        <Button className='flex items-center gap-2 text-base bg-orange-600 text-white rounded-md w-50 md:h-12  h-10'>
                            <span>Start Cooking Free</span>
                            <ArrowRight color='white' size={14} />
                        </Button>
                    </div>
                    <div className='border-4 rounded-md border-black'>
                        <img src={cover} className='md:h-118 h-72 w-auto' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Main