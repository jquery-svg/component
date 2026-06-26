import axios from "axios";
import { memo, useEffect, useState } from "react";
import { FiUsers } from "react-icons/fi";
import { HiOutlineCube } from "react-icons/hi2";
const  DashboardCard = () => {
  const [cards , setCards] = useState([]);
  const [loader , setLoader] = useState(null);
  const [erorr , setError] = useState(null);

  useEffect(()=>{

    const handleApi = async ()=>{
      try {
        setLoader(true);
        const res = await axios.get('http://localhost:300/dashboardCards');
        setCards(prev => res.data);
        setLoader(false);    
      } catch (error) {
        console.log(error);
        setError(true);
      }finally{
        setLoader(false)
      }
    }
    handleApi();
  },[])

  console.log(cards);
  
  return (
    <>
    <section>
    <div className="w-full h-screen flex justify-center items-center gap-3 p-2">
      {cards.map((card)=>(
        <div key={card.id} className="w-full h-40 px-3 py-7 flex flex-col gap-5 border border-black rounded-lg">
        <div>{<card.icon className="text-gray-700 text-xl" />}</div>
        <div><p className="text-xs text-[#ACB0BA]">{card?.title}</p></div>
        <div className="w-full flex justify-between items-center">
          <span><h4 className=" font-bold text-2xl">{((card?.value).toLocaleString('en-US'))}</h4></span>
          <span><p className="text-xs text-[#E35C4E]">{((card.value) / 10000 * 100).toFixed(2)}%</p></span>
        </div>
        </div> 
        ))
      }
    </div>
    </section>
    </>
  )
}

export default memo(DashboardCard);