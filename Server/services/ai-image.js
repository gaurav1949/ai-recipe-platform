import { createApi } from "unsplash-js"
const unsplash=createApi({accessKey:process.env.UNSPLASH_KEY})
export const findingImage=async(name)=>{
   const{data,error}=await unsplash.GET('/search/photos',{
     params:{
         query:{
             query:`${name} food`,
             per_page:1,
             orientation:"landscape",
         },
     },
   })
   if(error) throw error;
   return data.results[0] || null;
}
