"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabaseClient } from "@/lib/client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

const LoginPage = () => {
  const supabase = supabaseClient();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleUserName = (event) => {
    setUserName(event.target.value);
  };
  const handlePassword = (event) => {
    setPassword(event.target.value);
  };
  const handleEmail = (event) => {
    setEmail(event.target.value);
  };

  const signIn = async () => {
    const response = await supabase.auth.signUp({
      email: email,
      username: userName,
      password: password,
    });

    console.log(response, "aoaoaoa");

    await supabase.from("profile").insert({
      authId: response.data.user.id,
      userName: userName,
    });
  };

  const logIn = async () => {
    const response = await supabase.auth.signInWithPassword({
      email: email,
      username: userName,
      password: password,
    });
      if (response.data.user !== null) {
        router.push('/create-quiz')
      } else {
        alert ('dahin orold')
      }

    console.log(userName, password);
  };
  return (
    <div className="p-80">
      <div>email</div>
      <Input
        id="email"
        type="email"
        required
        onChange={handleEmail}
        value={email}
        className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus:outline-none transition-all duration-200"
      />
      <div>username</div>
      <Input
        id="userName"
        placeholder="Username"
        required
        onChange={handleUserName}
        value={userName}
        className="w-full bg-white border border-gray-300 text-gray-800 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus:outline-none transition-all duration-200 placeholder:text-gray-300"
      />
      <div>password</div>
      <Input
        id="password"
        type="password"
        required
        onChange={handlePassword}
        value={password}
        className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus:outline-none transition-all duration-200"
      />

      <Button
        onClick={signIn}
        variant="outline"
        className="w-full bg-[#2b2b2b] hover:bg-black text-white font-medium py-2.5 rounded-xl transition-all duration-200 shadow-sm active:scale-95 text-xs"
      >
        Sign up
      </Button>
      <Button
        onClick={logIn}
        className="w-full bg-[#2b2b2b] hover:bg-black text-white font-medium py-2.5 rounded-xl transition-all duration-200 shadow-sm active:scale-95 text-xs"
      >
        Log in
      </Button>
    </div>
  );
};
export default LoginPage;
