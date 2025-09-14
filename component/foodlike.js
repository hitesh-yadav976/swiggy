// import {gridElements} from "../datas/fooddata";
// import Foodcard from "./Foodcard";

// export default function Foodlike(){

//     return(
//         <>
//         <div className="w-[80%] container mx-auto">
//         {
//             gridElements.map((element)=><Foodcard key={element.id} element={element}></Foodcard>)
//         }
//         </div>
//         </>
//     )
// }

import gridElements from "../datas/fooddata"


export default function Foodlike(){

  return (
<div className="mt-10">
    <div><h2 className="font-bold text-3xl ml-9">What's on your mind?</h2></div>
    <div className="grid grid-cols-10 pl-10 pr-10">
      {gridElements.map((element) => (
       <div key={element.id}>
          <a href={element.action.link}>
          <img   className="w-[144] h-[180]" 
            src={`https://media-assets.swiggy.com/swiggy/image/upload/${element.imageId}`} /></a>
        </div>
      ))}
    </div></div>
  );
}
