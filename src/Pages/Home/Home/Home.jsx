import Contact from "../../Contact/Contact";
import About from "../About/About";
import Hero from "../Hero/Hero";
// import Pricing from "../Pricing/Pricing";
import Reviews from './../Reviews/Reviews';

const Home = () => {
  return (
    <div>
      <Hero></Hero>
      <About></About>
      <Reviews/>
      {/* <Pricing/> */}
      <div className="dark:bg-[#0b113a]" >
        <Contact isContact={false} />
      </div>
    </div>
  );
};

export default Home;
