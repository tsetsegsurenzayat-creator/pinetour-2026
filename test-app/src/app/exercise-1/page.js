import {ExamScore} from "../_components/ExamScore.jsx"


export default function Home() {
 const students = [
  { name: "Батаа", score: 78 },
  { name: "Сараа", score: 55 },
  { name: "Нараа", score: 92 },
  { name: "Тэмүүлэн", score: 43 },
  { name: "Оюунаа", score: 60 },
];
  
   return (
     <div>
       <div>exercise-1</div>
      {students.map((Hihi, index) => {
        return (
        <ExamScore  key={index} name= {Hihi.name} score= {Hihi.score}/>
      )
    })}
  </div>
  );  
}