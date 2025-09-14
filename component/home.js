import Header from "./header";
import Foodlike from "./foodlike";
import FoodOutlet from "./foodoutlet";
import Appinfo from "./appdownload";

export default function Home(){

    return(

        <>
        <Header></Header>
        <Foodlike></Foodlike>
        <div className=" h-[2] bg-gray-400 ml-10 mr-20 mt-15 "></div>
        <FoodOutlet></FoodOutlet>
        <Appinfo></Appinfo>
        </>

    )
} 