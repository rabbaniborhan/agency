// FrameworkIntegration component
function FrameworkIntegration({ icon, name }) {
  return (
    <div className="relative group w-full min-w-[2rem] transform  place-items-center rounded-xl border dark:border-gray-700 bg-white px-1 py-2 transition-all hover:scale-105 hover:border-blue-gray-900 hover:bg-blue-gray-50 dark:bg-transparent hover:bg-opacity-25 mx-auto text-center flex justify-center">
      <img
        src={icon}
        className="my-6 grid h-20 w-20 object-contain"
        alt={name}
      />
      <span className="text-blue-gray-900   opacity-0 absolute bottom-0 left-0 right-0  dark:bg-transparent p-2 text-center transition-opacity duration-300 pointer-events-none  group-hover:opacity-100 ">
        {name}
      </span>
    </div>
  );
}

// Sample data
const frameworks = [
  {
    icon: <i className="fab fa-react text-4xl"></i>,
    name: "React",
    link: "https://reactjs.org/",
  },
  {
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png",
    name: "Angular",
    link: "https://angular.io/",
  },
  {
    icon: <i className="fab fa-vuejs text-4xl"></i>,
    name: "Vue.js",
    link: "https://vuejs.org/",
  },
];

// App component
function Tools({ title, className }) {
  return (
    <div className={` bg-[#f0f2f9] dark:bg-primary ${className}`}>
      <h1 className="text-gray-800 dark:text-white lg:text-4xl text-3xl font-extrabold leading-9">
        {title}
      </h1>
      <div className="grid sm:grid-cols-5  py-10 gap-4">
        {frameworks.map((framework, index) => (
          <FrameworkIntegration key={index} {...framework} />
        ))}
      </div>
    </div>
  );
}

export default Tools;
