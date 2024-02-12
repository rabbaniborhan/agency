import PageHeader from "../../Components/PageHeader";
import Process from "./Process";
import Tools from "./Tools";

const SingleService = () => {
  return (
    <div>
      <PageHeader />
      <Process />
      <Tools
        title="Tools We Use" className='px-40'/>
    </div>
  );
};

export default SingleService;
