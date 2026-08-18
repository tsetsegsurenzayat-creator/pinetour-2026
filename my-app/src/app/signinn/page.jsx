'use client'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabaseClient } from "@/lib/supabase-client";

const LoginPage = () => {
  const supabase = supabaseClient();

  const signIn = async () => {
    const response = await supabase.auth.signUp({
      email: "Tsetse@gmail.com",
      password: "tsetse1234",
    });
    console.log(response);
  };

  const logIn= async () => {
    const response= await supabase.auth.signInWithPassword({
        email: "Tsetse@gmail.com",
      password: "tsetse1234",
    })
  }
  return (
    <div>
      <Input placeholder="email" />
      <Input placeholder="password" />
      <Button onClick={signIn}>Sign in</Button>
      <Button onClick={logIn}>Log in</Button>
    </div>
  );
};
export default LoginPage;
