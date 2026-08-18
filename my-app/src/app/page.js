"use client";

import { supabaseClient } from "@/lib/supabase-client";
import { useEffect, useState } from "react";
import { AddStudentDialog } from "./_components/AddStudentDialog";
import { Button } from "@/components/ui/button"
import Router from "next/router";

export default function Home() {
  const DB = supabaseClient();
  const [classes, setClasses] = useState([]);
  const [name, setName] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [teacherName, setTeacherName] = useState("");
  const [isOpen, setIsOpen] = useState(false)
  const [selectedClass, setSelectedClass] = useState(null)

  const handleName = (event) => {
    setName(event.target.value);
  };
  const handleRoomNumber = (event) => {
    setRoomNumber(event.target.value);
  };
  const handleTeacherName = (event) => {
    setTeacherName(event.target.value);
  };

  const createClass = async () => {
     await DB.from('class').insert({
      name: name,
      roomNumber: Number(roomNumber),
      teacherName: teacherName,
    });


  };

  useEffect(() => {
    const getClass = async () => {
      const response = await DB.from("class").select("*");
      setClasses(response.data);
    };
    getClass();
  }, []);


 const openDialog= () => {
  setIsOpen((prev) => !prev

  )}

   const selectClass = (item) => {
      openDialog()
      setSelectedClass(item)
   }
   const logOut= async() => {
    
   }

  return (
    <>
      <input placeholder="name" onChange={handleName} value={name}/>
      <input placeholder="room number" onChange={handleRoomNumber} value={roomNumber} />
      <input placeholder="teacher name" onChange={handleTeacherName} value={teacherName}/>
      <button onClick={createClass}>create class</button>

      {classes.map((item) => {
        return (
          <div key={item.id}>
          {item.name} {item.roomNumber} {item.teacherName}
          <Button onClick={() => selectClass(item)}>add student</Button>
          </div>
        )
      })}
      <AddStudentDialog isOpen={isOpen} openDialog={openDialog} selectedClass={selectedClass}/>
      <Button onclick={logOut}>Log out</Button>

    </>
  );
}
