import { Outlet } from "react-router-dom";
import Header from "../Pages/Shared/Header/Header";
import Footer from "../Pages/Shared/Footer/Footer";
import ScrollToTop from "../Pages/Shared/ScrollToTop/ScrollToTop";


const Main = () => {
    return (
        <div>
            <Header></Header>
            <Outlet/>
            <Footer></Footer>
            <ScrollToTop></ScrollToTop>
           
        </div>
    );
};

export default Main;