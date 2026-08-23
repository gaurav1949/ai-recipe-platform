import React, { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'
import { Button, Input } from '@base-ui/react'
import { ChefHat, PackageOpen, Plus } from 'lucide-react'
import { ShoppingCart } from 'lucide-react'
import api from '@/lib/axios'
import { Trash } from 'lucide-react';
import { ScaleLoader } from 'react-spinners'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Link, useNavigate } from 'react-router-dom'
const MyPantry = () => {
  const [items, setItems] = useState([]);
  const [data, setData] = useState({
    ingredient_name: "",
    quantity: ""
  });
  const [error, setError] = useState({
    ingredient_name: "",
    quantity: ""
  })
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
    setError({
      ...error,
      [e.target.name]: ""
    })
  }
  const handleAdd = async (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!data.ingredient_name) {
      newErrors.ingredient_name = "Ingredient's Name is Required!";
    }
    if (!data.quantity) {
      newErrors.quantity = "Quantity is Required!";
    }
    if (Object.keys(newErrors).length > 0) {
      setError(newErrors);
      return;
    }
    setLoading(true);
    try {
      await api.post('/mypantry/', { ingredient_name: data.ingredient_name, quantity: data.quantity });
      setData({
        ingredient_name: "",
        quantity: ""
      })
      setError({
        ingredient_name: "",
        quantity: ""
      })
      const response = await api.get(`/mypantry/`);
      setItems(response.data.pantry);
      setOpenDialog(false);
    }
    catch (error) {
      console.log(error);
    }
    finally {
      setLoading(false);
    }
  }
  const handleDelete = async (id) => {
    try {
      await api.delete(`/mypantry/${id}`);
      setItems(prev => prev.filter(item => item.id !== id))
    }
    catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    const fetchItems = async () => {
      const response = await api.get(`/mypantry/`);
      setItems(response.data.pantry);
    }
    fetchItems();
  }, [])
  if (loading) {
    return <div className='fixed inset-0 flex justify-center items-center'><ScaleLoader color='orange' size={14} /></div>
  }
  return (
    <div className='flex flex-col min-h-screen space-y-20'>
      <Navigation />
      <div className='flex justify-center items-center flex-col space-y-10'>
        <div className='w-full max-w-5xl mx-auto flex justify-between items-center md:px-3 px-2'>
          <div className='flex flex-row gap-4 items-start'>
            <ShoppingCart className='text-orange-600 w-12 h-12 md:w-[70px] md:h-[70px]' />
            <div className='flex flex-col'>
              <h1 className='md:text-5xl text-xl font-bold'>My Pantry</h1>
              <span className='md:text-lg text-sm text-gray-500'>Manage your Ingredients</span>
            </div>
          </div>

          <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogTrigger>
              <Button className="bg-orange-600 hover:bg-orange-700 rounded-md md:w-40 w-35 md:h-9 h-8 flex flex-row items-center gap-2 md:px-4 px-2">
                <Plus size={18} className='text-white font-bold' />
                <span className='text-white  md:text-base text-sm cursor-pointer'>Add to Pantry</span>
              </Button>
            </DialogTrigger>

              <DialogContent className='w-full md:max-w-lg max-w-sm'>
                <DialogHeader>
                  <DialogTitle className='text-lg font-semibold'>Add Items</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAdd}>
                  <div className='space-y-4'>
                    <Input name='ingredient_name' placeholder='Enter Ingredient' value={data.ingredient_name} onChange={handleChange} className="w-full  px-3 py-2 text-sm rounded-md text-black border border-gray-600" />
                    {error.ingredient_name && <p className='text-red-500 text-sm'>{error.ingredient_name}</p>}
                    <Input name='quantity' placeholder='Enter Quantity (e.g. 25 Potatoes,30 Tomatoes,etc)' value={data.quantity} onChange={handleChange} className="w-full px-3 py-2 text-sm rounded-md border border-gray-600" />
                    {error.quantity && <p className='text-red-500 text-sm'>{error.quantity}</p>}
                    <Button type='submit' className="text-white text-base bg-orange-600 w-full rounded-md h-9">Add to Pantry</Button>
                  </div>
                </form>
              </DialogContent>
            
          </Dialog>
        </div>
        {items.length > 0 ? (
          <div className='w-full max-w-5xl mx-auto flex flex-col space-y-4 md:px-3 px-2'>
            <Link to='/aisuggestions'>
              <div className='bg-green-600 p-3'>
                <div className='flex flex-row items-center gap-3'>
                  <ChefHat size={70} className='text-white' />
                  <div className='flex-col gap-1'>
                    <h1 className='text-xl font-semibold text-white'>What Can I Cook Today?</h1>
                    <span className='text-sm text-gray-200'>Get AI suggestions for your {items.length} ingredients</span>
                  </div>
                </div>
              </div>
            </Link>
            <div className='grid grid-cols-3 gap-3'>
              {items.map((item) => (
                <div className='shadow-xl border-2 border-gray-300 md:p-3 p-1 flex flex-col space-y-1'>
                  <div className='flex justify-between items-center'>
                    <span className='md:text-lg text-base font-bold'>{item.ingredient_name}</span>
                    <Trash size={18} onClick={() => { handleDelete(item.id) }} className='cursor-pointer' />
                  </div>
                  <span className='md:text-sm text-xs text-gray-500'>{item.quantity}</span>
                  <span className='md:text-sm text-xs text-gray-500 mt-2'>Added {item.created_at.split("T")[0]}</span>
                </div>
              ))}

            </div>
          </div>
        )

          : (
            <div className='w-full max-w-5xl mx-auto border-2 border-gray-300 shadow-xl h-80 md:px-3 px-2 flex justify-center items-center'>
              <div className='flex flex-col gap-2 items-center'>
                <PackageOpen size={70} className='text-orange-600' />
                <span className='text-3xl font-semibold'>Your Pantry is Empty</span>

                <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                  <DialogTrigger>
                    <Button className="bg-orange-600 hover:bg-orange-700 rounded-md w-50 h-10 flex flex-row items-center gap-2 p-4 mt-4">
                      <Plus size={18} className='text-white font-bold' />
                      <span className='text-white  text-base'>Add your first item</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className='text-lg font-semibold'>Add Items</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAdd}>
                      <div className='space-y-4'>
                        <Input name='ingredient_name' placeholder='Enter Ingredient' value={data.ingredient_name} onChange={handleChange} className="w-full px-3 py-2 text-sm rounded-md text-black border border-gray-600" />
                        {error.ingredient_name && <p className='text-red-500 text-sm'>{error.ingredient_name}</p>}
                        <Input name='quantity' placeholder='Enter Quantity (e.g. 25 Potatoes,30 Tomatoes,etc)' value={data.quantity} onChange={handleChange} className="w-full px-3 py-2 text-sm rounded-md border border-gray-600" />
                        {error.quantity && <p className='text-red-500 text-sm'>{error.quantity}</p>}
                        <Button type='submit' className="text-white text-base bg-orange-600 w-full rounded-md h-9">Add to Pantry</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>

              </div>
            </div>
          )
        }
      </div >
    </div >
  )
}

export default MyPantry