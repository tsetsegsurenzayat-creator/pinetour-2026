"use client";

import { supabaseClient } from "@/lib/client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"


const Page = () => {
  const DB = supabaseClient();
  const [post, setPost] = useState(null);
  const params = useParams();
  const [comment, setComment] = useState("")
  const postId= params.postId
 

  useEffect(() => {
    const fetchPost = async () => {
      const response = await DB.from("petPost")
        .select(
          "imageUrl, description, userId, created_at, petComments(created_at, body)",
        )
        .eq("id", postId);
      console.log(response);

      setPost(response.data[0]);
    };
    fetchPost();
  }, []);

  const handleComment = (event) => {
    setComment(event.target.value)
  }

  const addComment= async() => {
    const response= await DB.from("petComments").insert({
      postId: postId,
      body: comment
    })
    .select("*")
    setPost((prev) => {
      return{
        ...prev,
        petComments: [
          ...prev.petComments,
          {
            body: comment,
          }
        ]
      }
    })
  } 

  

  if(post === null) return <div>unshij bn</div>
  return (
<div className="relative min-h-screen w-full flex items-center justify-center p-4 bg-[#bde0fe] overflow-hidden">
  
 
  <div 
    className="absolute inset-0 opacity-40 pointer-events-none" 
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Ctext x='15' y='35' font-size='24'%3E%3C/text%3E%3Ctext x='55' y='75' font-size='24'%3E%3C/text%3E%3C/svg%3E")`,
      backgroundRepeat: 'repeat',
      backgroundSize: '80px 80px'
    }}
  />

  {/* Үндсэн Карт */}
  <div className="relative z-10 w-full max-w-sm bg-white rounded-3xl shadow-2xl p-6 space-y-5">
    
    {/* Постны дээд хэсэг: Тайлбар ба Зураг */}
    <div className="space-y-3.5">
      {post.description && (
        <p className="text-gray-800 text-xs leading-relaxed px-0.5 font-normal">
          {post.description}
        </p>
      )}
      
      {post.imageUrl && (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 max-h-80">
          <img 
            src={post.imageUrl} 
            alt="Post media" 
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
        </div>
      )}
    </div>

    {/* Сэтгэгдлийн хэсэг */}
    <div className="border-t border-gray-100 pt-4 space-y-4">
      
      {/* Сэтгэгдэл бичих болон Товчлуур */}
      <div className="space-y-2">
        <Textarea 
          placeholder="Write a comment..." 
          value={comment} 
          onChange={handleComment}
          className="w-full bg-white border border-gray-300 text-gray-800 text-xs rounded-xl p-3 focus:bg-white focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus:outline-none transition duration-200 resize-none min-h-[70px] placeholder:text-gray-300"
        />
        <div className="flex justify-end">
          <Button 
            onClick={addComment}
            className="bg-[#2b2b2b] hover:bg-black text-white text-xs font-medium px-4 py-2 rounded-xl transition duration-200 shadow-sm active:scale-95"
          >
            Add comment
          </Button>
        </div>
      </div>

      {/* Жагсаагдсан сэтгэгдлүүдийн жагсаалт */}
      <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
        {post.petComments.map((comment, index) => {
          return (
            <div 
              key={index} 
              className="bg-gray-50 border border-gray-200/80 rounded-xl p-2.5 text-xs text-gray-700 leading-normal"
            >
              {comment.body}
            </div>
          );
        })}
      </div>

    </div>

  </div>
</div>
  );
};
export default Page;
