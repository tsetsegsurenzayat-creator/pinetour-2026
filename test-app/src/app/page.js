import {TestComponent} from "./_components/TestComponent.jsx"


export default function Home() {
  const foods = [
    { name: "Бууз", price: 1200 },
    { name: "Хуушуур", price: 1500 },
    { name: "Цуйван", price: 8000 },
    { name: "Боодог", price: 25000 },
  ];
   return (
     <div>
       <div>Home page</div>
      {foods.map((Hihi, index) => {
        return (
        <TestComponent  key={index} name= {Hihi.name} price= {Hihi.price}/>
      )
    })}
  </div>
  );  
}