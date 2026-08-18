'use client'
import { supabaseClient } from '@/lib/client'
import { useRouter } from 'next/navigation'
import {useState, useEffect} from 'react'

const Page = () => {
  const router = useRouter();
    const DB = supabaseClient()
    const [post , setPost] = useState([])
    useEffect(()=> {
    const getPost = async ()=> {
      const response= await DB.from("petPost").select("*");
      setPost(response.data || [])
      console.log(response.data)
    }
    getPost()
    
    
  }, [])
  return (
<div className="relative min-h-screen w-full p-6 flex justify-center items-start bg-[#bde0fe] overflow-hidden">
  
  {/* Арын дэвсгэрийн сарвуу болон тэжээвэр амьтны эможитой хээ */}
  <div 
    className="absolute inset-0 opacity-40 pointer-events-none" 
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ctext x='10' y='30' font-size='22'%3E%3C/text%3E%3Ctext x='60' y='40' font-size='20'%3E%3C/text%3E%3Ctext x='20' y='80' font-size='20'%3E%3C/text%3E%3Ctext x='70' y='85' font-size='22'%3E%3C/text%3E%3C/svg%3E")`,
      backgroundRepeat: 'repeat',
      backgroundSize: '100px 100px'
    }}
  />

  {/* Жагсаалтын торлог бүтэц (Grid) */}
  <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {post?.map((data) => {
      return (
        <div 
          key={data.id} 
          onClick={() => router.push(`/get-post/${data.id}`)}  
          className="group cursor-pointer bg-white border-none rounded-3xl p-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
        >
          {/* Зурагны хэсэг */}
          <div className="relative w-full h-52 overflow-hidden rounded-2xl bg-gray-50 border border-gray-100 mb-3">
            <img 
              src={data.imageUrl} 
              alt="Post image"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Зурагны дээд булан дахь сарвуун эможи badge */}
            <span className="absolute top-2.5 right-2.5 bg-white/80 backdrop-blur-md px-2 py-1 rounded-full text-xs shadow-sm">
              
            </span>
          </div>

          {/* Текстэн тайлбар */}
          <div className="text-gray-800 text-xs font-medium line-clamp-2 px-1 flex items-start gap-1.5">
            <span>✨</span>
            <span>{data.description}</span>
          </div>
        </div>
      );
    })}
  </div>
</div>
  )
}
export default Page;