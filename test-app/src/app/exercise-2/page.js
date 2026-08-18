import {Coursess, ExamScore} from "../_components/Courses.jsx"


export default function Home() {
 const courses = [
  { name: "React Fundamentals", price: 450000, discount: true, seatsLeft: 2 },
  { name: "Next.js Mastery", price: 600000, discount: false, seatsLeft: 8 },
  { name: "TypeScript Deep Dive", price: 500000, discount: true, seatsLeft: 0 },
  { name: "Cloudflare Workers", price: 550000, discount: false, seatsLeft: 1 },
];
  
   return (
     <div>
       <div>exercise-2</div>
      {courses.map((Hihi, index) => {
        return (
        <Coursess  key={index} name= {Hihi.name} price= {Hihi.price} seatsLeft= {Hihi.seatsLeft} discount={Hihi.discount}/>
      )
    })}
  </div>
  );  
}
// React Fundamentals — 450000₮ → 360000₮   ⚠ Цөөхөн суудал үлдсэн!
// Next.js Mastery — 600000₮
// TypeScript Deep Dive — Бүртгэл дүүссэн
// Cloudflare Workers — 550000₮   ⚠ Цөөхөн суудал үлдсэн!