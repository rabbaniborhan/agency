import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
const SingleFeature = ({ feature }) => {
  const { icon, title, paragraph } = feature;
  return (
    <div className="w-full border transition-all duration-500 dark:hover:text-white  rounded-lg dark:border-gray-700 px-8 py-4 ">
      <div className="wow fadeInUp" data-wow-delay=".15s">
        <div className="mb-10 flex h-[75px] w-[75px] items-center justify-center rounded-md dark:text-white bg-opacity-10 text-primary">
          {icon}
        </div>
        <h3 className="mb-5 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
          {title}
        </h3>
        <p className="pr-[10px] transition-all duration-500 hover:text-primary dark:hover:text-white pt-3 text-lg  font-medium leading-relaxed text-body-color">
          {paragraph}
        </p>
        <div className="p-3 p w-10 mb-2 mt-8 text-end h-10 flex items-center justify-center text-white bg-secondary rounded-full">
          <Link className="py-2" to="">
            <FaArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SingleFeature;
