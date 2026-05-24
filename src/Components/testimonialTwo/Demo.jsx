import { useState } from "react";



export default function Slider() {

const [slide , setSlide] = useState(0);
const [cards , setCards] = useState([
  "card1",
  "card2",
  "card3",
  "card4",
  "card5",
  "card6",
]);

console.log(cards.length);

const leftBtn = (()=>{
  const prevSlide = slide + 405;
  console.log(prevSlide);
  
  if (prevSlide > 0) {
    setSlide(-2025);
  }else{
    setSlide(prevSlide);
  }
  
  
})
const rightBtn = (()=>{
    const nextSlide = slide - 405;
    console.log(nextSlide);
    
  if (slide <= (-2430)) {
    setSlide(0)
  }else{
    setSlide(nextSlide);
  }

  console.log(slide);
})


  return (
 <>  
       <div className="flex justify-center gap-5 p-2">
      <button
      onClick={(e)=>leftBtn(e)}
       className="bg-blue-600 w-24 rounded border-none hover:bg-blue-400 transition-all duration-200 text-white p-2">L</button>
      <button
      onClick={(e)=>rightBtn(e)}
       className="bg-blue-600 w-24 rounded border-none hover:bg-blue-400 transition-all duration-200 text-white p-2">R</button>
       </div>
      <div className="w-full h-screen flex items-center justify-center bg-gray-100 border border-black">

      <div className="w-[1200px] h-[400px] overflow-hidden border border-black">

        <div style={{
            transform: `translateX(${slide}px)`
          }}
        className= "  flex gap-4 transition-transform duration-500 border border-black">
          {
            cards.map((card,index)=>(

              <div key={index} className="min-w-[calc((100%-32px)/3)] h-[400px] bg-red-400 flex items-center justify-center text-3xl font-bold border border-black">
            {card}
          </div>
            ))
          }

        </div>

      </div>

    </div>
 </>
  );
}