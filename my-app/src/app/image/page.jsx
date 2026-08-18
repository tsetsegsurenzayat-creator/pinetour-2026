"use client"
import { supabaseClient } from "@/lib/supabase-client"
import { useState } from "react"
const { Input } = require("@base-ui/react")


const Page = () => {
    const supabase = supabaseClient()
    const [image, setImage] = useState(null)


    const handleImage= async (event) => {
      const file= (event.target.files[0])

      const response= await supabase.storage.from("imag").upload("pets", file)
    }
    return <Input type="file" onChange={handleImage} />
    
}
export default Page()