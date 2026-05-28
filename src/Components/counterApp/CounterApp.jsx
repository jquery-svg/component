
// import { useEffect, useState } from 'react'

// export default function CounterApp() {
//    const [count , setCount] = useState(0);
 
// const handleOnClik = (()=>{
//   const setIntervalId = setInterval(() => {
//     console.log("Timer start");
//     setCount(prev => prev + 1);
//   }, 1000);

// })

//    useEffect(() => {
  
//     handleOnClik();

//   return ()=>{
//     console.log("Timer Stop");
//    clearInterval(setIntervalId);
//   }
//    }, [])
//    return (
//     <>
//     <div className='flex justify-center items-center p-4'>
//       <div><h2>{count}</h2></div>
//         <button className='bg-orange-500 hover:bg-orange-800 text-white duration-500 transition-all rounded-lg p-2'
//         onClick={handleOnClik}
//         >Increase</button>
//     </div>
//     </>
//   )
// }
