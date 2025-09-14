import {restaurants} from "../datas/restaurantData"


export default function FoodOutlet(){

    console.log(restaurants)
    console.log(restaurants.info)
return (
    <>
    <div className="pl-25 pr-25 mb-20">
        <div className="mt-10 ml-10 font-bold text-2xl"><h2>Best Food Outlet Near Me</h2></div>
        <div className="overflow-x-scroll whitespace-nowrap scrollbar-hide w-full mt-5">
  {restaurants.map((element) => (
    <div key={element.info.id} className="inline-block mr-4 bg-gray-200 rounded">
      <a href={element.cta.link}>
        <img
          src={`https://media-assets.swiggy.com/swiggy/image/upload/${element.info.cloudinaryImageId}`}
          alt={element.info?.name || "Food Image"}
          className="w-[312px] h-[207px] object-cover rounded"/>
          <div className="bg-white font-bold"><h2>{element.info.name}</h2></div>
          <div className="bg-white ">{element.info.avgRatingString}  {element.info.sla.slaString}</div>
          <div className="bg-white text-gray-400">{element.info.cuisines}</div>
          <div className="bg-white text-gray-400">{element.info.areaName}</div>
      </a>
    </div>
  ))}
</div>

    </div>
    </>
);

}

