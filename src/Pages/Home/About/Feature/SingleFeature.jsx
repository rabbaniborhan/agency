import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
const SingleFeature = ({ feature }) => {
  const { icon, title, paragraph } = feature;
  return (
    <div className="w-full h-[480px] relative  border transition-all duration-500 dark:hover:text-white  rounded-lg dark:border-gray-700 px-8 py-4 ">
      <div className="wow fadeInUp  " data-wow-delay=".15s">
        <div className="mb-2 mt-1 flex h-[75px] w-[75px]  rounded-md dark:text-white bg-opacity-10 text-primary">
          {icon}
        </div>

        <h3 className="mb-3 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
          {title}
        </h3>

        <p className="pr-[10px] transition-all duration-500 hover:text-primary dark:hover:text-white pt-3 text-lg font-medium leading-relaxed text-body-color">
          {paragraph}
        </p>

        <div className=" absolute bottom-3 left-8 ">
          <Link
            to=""
            className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-white"
          >
            <FaArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SingleFeature;
