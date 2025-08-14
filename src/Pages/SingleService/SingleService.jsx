import PageHeader from "../../Components/PageHeader";
import Process from "./Process";
import Tools from "./Tools";

const SingleService = () => {
  return (
    <div>
      <PageHeader />
      <Process />
      <Tools title="Tools We Use" className="p-4" />
    </div>
  );
};

export default SingleService;
