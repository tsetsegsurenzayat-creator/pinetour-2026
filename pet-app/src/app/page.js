"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabaseClient } from "@/lib/client";
import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const LoginPage = () => {
  const supabase = supabaseClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const router = useRouter()
  

  const handleEmail = (event) => {
    setEmail(event.target.value);
  };
  const handlePassword = (event) => {
    setPassword(event.target.value);
  };
  const canSubmit = email.trim().length > 0 && password.trim().length > 0;

  const signIn = async () => {
    const response = await supabase.auth.signUp({
      email: email,
      password: password,
    });
    console.log(response);
  };

  const logIn = async () => {
    const response = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    if (response.data.user !== null) {
      router.push('/CreatePost')
    } else {
      alert ('dahin orold')
    }
  };
  
  console.log(email, password)
  return (
    
  <div className="min-h-screen w-full flex items-center justify-center bg-[#bde0fe] p-4">
  <Card className="w-full max-w-sm bg-white border-none rounded-3xl shadow-xl p-6 space-y-6 transition-all duration-300">
    
    {/* Гарчиг болон тайлбар */}
    <CardHeader className="p-0 space-y-1.5 text-center">
      <CardTitle className="text-xl font-bold text-gray-900 tracking-tight">
        Welcome Back
      </CardTitle>
      <CardDescription className="text-gray-500 text-xs">
        Enter your credentials to sign in or create an account
      </CardDescription>
    </CardHeader>

    {/* Оруулах хэсгүүд */}
    <CardContent className="p-0 space-y-4">
      {/* Имэйл */}
      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-xs font-medium text-gray-400">
          Email
        </label>
        <Input
          id="email"
          type="email"
          placeholder="m@example.com"
          required
          onChange={handleEmail}
          value={email}
          className="w-full bg-white border border-gray-300 text-gray-800 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus:outline-none transition-all duration-200 placeholder:text-gray-300"
        />
      </div>

      {/* Нууц үг */}
      <div className="space-y-1.5">
        <label htmlFor="password" className="block text-xs font-medium text-gray-400">
          Password
        </label>
        <Input
          id="password"
          type="password"
          required
          onChange={handlePassword}
          value={password}
          className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus:outline-none transition-all duration-200"
        />
      </div>
    </CardContent>

    {/* Хоёр товчлуур */}
    <CardFooter className="p-0 flex flex-col gap-2.5 pt-1">
      {/* Үндсэн товч - Log in */}
      <Button 
        onClick={logIn} 
        className="w-full bg-[#2b2b2b] hover:bg-black text-white font-medium py-2.5 rounded-xl transition-all duration-200 shadow-sm active:scale-95 text-xs"
      >
        Log in
      </Button>

      {/* Туслах товч - Sign in */}
      <Button 
        onClick={signIn} 
        variant="outline" 
        className="w-full border border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium py-2.5 rounded-xl transition-all duration-200 active:scale-95 text-xs"
      >
        Sign in
      </Button>
    </CardFooter>

  </Card>
</div>
  );
  
};
export default LoginPage;
