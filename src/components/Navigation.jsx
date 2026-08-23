import React, { useEffect, useState } from 'react'
import logo from "../assets/logo.png"
import { Utensils } from 'lucide-react'
import { Button } from './ui/button'
import { ChefHat } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '@/lib/axios';
import RecipeGenerate from './RecipeGenerate';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScaleLoader } from 'react-spinners';
import { ShoppingBasket } from 'lucide-react';

const Navigation = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loggedIn, setLoggedIn] = useState(false);
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await api.get('/auth/me');
                setUser(response.data.user);
            }
            catch (error) {
                console.log(error);
            }
        }
        fetchUser();
    }, [])

    useEffect(() => {
        const token = localStorage.getItem("token");
        setLoggedIn(!!token);
    }, [])
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate('/auth')
    }
    return (
        <nav className='h-17 rounded-md w-full bg-gray-100 flex items-center justify-around'>
            <div className='flex justify-center items-center mt-6'>
                <img src={logo} className='h-40 w-auto object-contain' />
            </div>
            <div className='hidden md:flex items-center gap-3'>
                <Link to='/myrecipes'>
                    <Button className='flex items-center gap-2 bg-transparent  hover:bg-transparent cursor-pointer'>
                        <Utensils size={14} className='text-gray-500' />
                        <span className='text-gray-600 font-semibold text-lg'>My Recipes </span>
                    </Button>
                </Link>
                <Link to='/mypantry'>
                    <Button className='flex items-center gap-2 bg-transparent hover:bg-transparent cursor-pointer'>
                        <ShoppingBasket size={18} className='text-gray-500' />
                        <span className='text-gray-600 font-semibold text-lg'>My Pantry</span>
                    </Button>
                </Link>
            </div>
            <div className='flex flex-row items-center space-x-8'>
                {loggedIn && user ? (
                    <RecipeGenerate>
                        <Button className='flex items-center gap-2 bg-transparent  hover:bg-transparent cursor-pointer' onClick={() => { navigate() }} >
                            <ChefHat className='text-gray-600 text-2xl font-semibold' />
                            <span className='text-gray-600 font-semibold text-lg'>How to Cook?</span>
                        </Button>
                    </RecipeGenerate>
                ) : (
                    <Link to='/auth'>
                        <Button className='flex items-center gap-2 bg-transparent  hover:bg-transparent cursor-pointer' >
                            <ChefHat className='text-gray-600 text-2xl font-semibold' />
                            <span className='text-gray-600 font-semibold text-lg'>How to Cook?</span>
                        </Button>
                    </Link>
                )}


                {loggedIn && user ? (
                    <DropdownMenu>
                        <DropdownMenuTrigger>

                            <Avatar>
                                <AvatarFallback className="font-bold text-lg w-20 h-8 bg-orange-600 text-white">{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>

                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuGroup>
                                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                <DropdownMenuItem className='text-base'>{user.name}</DropdownMenuItem>
                            </DropdownMenuGroup>
                            <Link to='/myrecipes'>
                                <DropdownMenuItem className=" flex items-center gap-2">
                                    <Utensils />
                                    <span className='text-[15px]'>My Recipes</span>
                                </DropdownMenuItem>
                            </Link>
                            <Link to='/mypantry'>
                                <DropdownMenuItem className=" flex items-center gap-2">
                                    <ShoppingBasket />
                                    <span className='text-[15px]'>My Pantry</span>
                                </DropdownMenuItem>
                            </Link>
                            <DropdownMenuItem className=" flex items-center gap-2 text-red-600" onClick={handleLogout}>
                                <LogOut />
                                <span className='text-base'>Logout</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
                    : (
                        <div className='hidden md:flex items-center flex-row gap-2'>
                            <Link to='/auth'>
                                <Button className="bg-transparent text-gray-600 font-semibold text-lg">Sign in</Button>
                            </Link>
                            <Link to='/auth'>
                                <Button className='bg-orange-600 text-white text-lg font-semibold rounded-full h-11 w-40'>Get Started</Button>
                            </Link>
                        </div>
                    )
                }
            </div>
        </nav>
    )
}
export default Navigation

