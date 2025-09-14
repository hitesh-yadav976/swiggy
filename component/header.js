export default function Header(){

return(
    <header className="font-serif">

<div className="flex bg-[#ff5200] pt-3 justify-between pb-4">
    <div>
        <img className="w-30 ml-10" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" alt="swiggy image"></img>
    </div>
    <div className="flex  gap-10 pr-5">
    <a target="_blank" className=" text-white pt-2">Swiggy Corporate</a>
    <a target="_blank" className=" text-white pt-2">Partner with us</a>
    <a target="_blank" className=" text-white border-1 border-radius-2 rounded cursor-pointer p-2">Get the App</a>
    <div><button className="bg-black text-white rounded  cursor-pointer px-3 mt-1.5 py-2" >Sign in</button></div></div>
</div>


<div className=" bg-[#ff5200]">
    <img className="absolute top-25 left-0 w-50 h-80 rounded-r-full" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
    <img className="absolute top-25 right-0 w-50 h-80 rounded-l-full" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
    <div className=" max-w-[60%] text-white text-4xl  pt-10 font-bold container mx-auto text-center">Order food and groceries.   Discover best restaurants. Swiggy it!</div>
    <div className="pt-6 mx-w-[70%] justify-center text-center flex gap-8 pb-6"> 
        <input className="w-50 rounded-xl bg-white border-0 px-4 text-2xl " placeholder="Delhi, India"></input>
        <input className="w-90 rounded-xl bg-white border-0 px-4" placeholder="search for restaurant , item and more"></input>
    </div>
</div>


<div className="bg-[#ff5200] flex row-auto justify-center gap-1 ">
<div className="w-[300]"> 
    <img className="cursor-pointer" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
</div>

<div className="w-[300]">
    <img className="cursor-pointer"  src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"></img>
</div>

<div className="w-[300]">
    <img className="cursor-pointer" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img>
</div>
    
</div>


    </header>
)

}