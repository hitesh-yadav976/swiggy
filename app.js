
import {React,useState} from "react";
import ReactDOM from "react-dom/client";

import Restaurant from "./component/restaurant";
import Restcard from "./component/restcard";
import Home from "./component/home";

import {BrowserRouter,Route,Routes,Router} from "react-router"
     

function App(){

    
return(
<>
{/* <Home></Home>
<Restaurant></Restaurant>
 */}
<BrowserRouter>
<Routes>
    <Route path="/" element={<Home></Home>}> </Route>
    <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route>
    <Route></Route>
</Routes>
</BrowserRouter>

</>

)
}


ReactDOM.createRoot(document.getElementById("root")).render(<App/>)
