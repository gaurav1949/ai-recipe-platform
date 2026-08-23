import React from 'react'
import { useState } from 'react'
import api from '@/lib/axios';
import { Input } from "@/components/ui/input"
import { useNavigate } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from './ui/button';
const Login = () => {
  const navigate=useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState({
    email: "",
    password: "",
  })
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError({
      ...error,
      [e.target.name]: "",
    })
  }
  const handleLogin = async (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    else if (formData.password.length < 6) {
      newErrors.password = "Password must be of atleast 6 characters";
    }
    if (Object.keys(newErrors).length > 0) {
      setError(newErrors);
      return;
    }
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { email: formData.email, password: formData.password });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setFormData({
        email: "",
        password: "",
      })
      setError({
        email: "",
        password: "",
      })
      navigate('/')
    }
    catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message);
    }
    finally {
      setLoading(true);
    }
  }
  return (
    <div className='flex flex-col'>
      <Card className="w-full md:max-w-md max-w-sm mt-4">
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-5">
            <Input type="email" value={formData.email} name="email" placeholder="Enter Email" className="p-4 text-black md:text-lg text-base rounded-lg w-full h-9" onChange={handleChange} />
            {error.email && (<p className="text-red-500 text-sm">
              {error.email}
            </p>)}
            <Input type="password" value={formData.password} name="password" placeholder="Enter Password" className="p-4 text-black md:text-lg text-base rounded-lg w-full h-9" onChange={handleChange} />
            {error.password && (<p className="text-red-500 text-sm">
              {error.password}
            </p>)}
          </CardContent>
          <div className='flex justify-center items-center mt-3'>
            <Button type="submit" className="bg-orange-600 text-white md:w-105 w-90 text-lg h-8 p-4" disabled={loading}>
              {loading ? <ClipLoader size={14} /> : "Login"}
            </Button>
          </div>
        </form>
      </Card>

    </div>
  )
}

export default Login