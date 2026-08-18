
'use client'

import { supabaseClient } from "@/lib/client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useRouter } from "next/navigation";



export default function Home() {
  const DB = supabaseClient();
  const [image , setImage,]= useState(null)
  const [description, setDescription]= useState("")
  const router=useRouter()


 
  


  const handleDesc= (event) => {
    setDescription(event.target.value)
  }

  const handleImg = (event) => {
    const file= event.target.files[0]
    setImage(file)
  }
  


  const addPost = async () => {
   const response= await DB.storage.from("pet-images").upload(`petPost/${Date.now()}`, image)
   const uploadedPath= response.data.path;
   const imageResponse= await DB.storage.from("pet-images").getPublicUrl(uploadedPath)


   const uploadedImageUrl= imageResponse.data.publicUrl;
   
   console.log("imageUrl", uploadedImageUrl);
   console.log("description", description);



   const postResponse = await DB.from('petPost').insert({
      imageUrl:uploadedImageUrl,
      description: description,
      isFound: false,
    })

    // postResponse();
    // console.log("postResponse", postResponse)
    if (response.data.user !== null) {
      router.push('/get-post')
    } else {
      alert ('dahin orold')
    }
  }
   return (
<div className="min-h-screen w-full flex items-center justify-center p-4 bg-[#bde0fe]">
  <Card className="w-full max-w-sm bg-white border-none rounded-3xl shadow-xl p-6 space-y-6 transition-all duration-300">
    
    {/* Гарчиг */}
    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
      <h2 className="text-xl font-bold text-gray-900 tracking-tight">Create Post</h2>
      <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse" />
    </div>

    <div className="space-y-4">
      {/* Текст оруулах хэсэг */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-400 ml-0.5">
          Description
        </label>
        <Input 
          placeholder="Write a description..." 
          onChange={handleDesc} 
          value={description}
          className="w-full bg-white border border-gray-300 text-gray-800 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus:outline-none transition-all duration-200 placeholder:text-gray-300"
        />
      </div>

      {/* Файл оруулах хэсэг */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-400 ml-0.5">
          Media
        </label>
        <div className="relative border border-dashed border-gray-300 hover:border-gray-400 bg-gray-50/50 rounded-xl p-2 transition duration-200">
          <Input 
            type="file" 
            onChange={handleImg} 
            className="w-full text-xs text-gray-500 cursor-pointer border-0 bg-transparent file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-[#2b2b2b] file:text-white hover:file:bg-black file:transition file:cursor-pointer"
          />
        </div>
      </div>
    </div>

    {/* Товчлуур */}
    <Button 
      onClick={addPost}
      className="w-full bg-[#2b2b2b] hover:bg-black text-white font-medium py-2.5 rounded-xl transition-all duration-200 shadow-sm active:scale-95 text-xs"
    >
      Publish Post
    </Button>

  </Card>
</div>
   )
}

      
          
    
