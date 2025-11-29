import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const PageLayout = ()=>{
    return(
    <div>
        <Navbar/>
        <main>
            <Outlet/>  
        </main>
    </div>
    )
}
export default PageLayout;