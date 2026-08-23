import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Login from '@/components/Login'
import Register from '@/components/Register'
const Auth = () => {
    const[Tab,setTab]=useState("login");
    return (
        <div className='flex justify-center items-center min-h-screen '>
            <Tabs value={Tab} onValueChange={setTab} defaultValue="login" className="w-full md:max-w-5xl max-w-2xl flex justify-center items-center">
                <TabsList className="grid grid-cols-2 w-full md:max-w-md max-w-sm space-x-3 h-20 flex items-center shadow-lg ">
                    <TabsTrigger value="login" className='text-lg'>Login</TabsTrigger>
                    <TabsTrigger value="register"  className='text-lg' >Register</TabsTrigger>
                </TabsList>
                <TabsContent value="login"><Login /></TabsContent>
                <TabsContent value="register"><Register setTab={setTab} /></TabsContent>
            </Tabs>
        </div>
    )
}

export default Auth