const TimelineItem = ({ date, title, description }) => {
  return (
    <div className="relative flex justify-between ">
      <div className="flex flex-col items-center w-10 mr-4 md:w-24">
        <div>
          <div className="flex items-center justify-center w-8 h-8 bg-blue-200 rounded-full dark:bg-gray-700">
            <div className="w-4 h-4 bg-primary rounded-full dark:bg-secondary"></div>
          </div>
        </div>
        <div className="w-px h-full bg-primary dark:bg-white"></div>
      </div>
      <div>
        <h2 className="inline-block px-4 py-2 mb-4 text-xs font-medium text-white bg-primary  dark:border dark:border-gray-700 dark:bg-transparent rounded-3xl dark:text-gray-100">
          {date}
        </h2>
        <div className="relative flex-1 mb-10 bg-white border-b-4 dark:border dark:bg-primary border-primary shadow dark:border-gray-700 rounded-3xl ">
          <div className="relative z-20 p-6">
            <p className="mb-2 text-xl font-bold text-gray-600 dark:text-gray-400">
              {title}
            </p>
            <p className="text-gray-700 dark:text-gray-500">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Process = () => {
  const timelineItems = [
    {
      date: "January 2002",
      title: "Company Started",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. veniam libero facilis minus reprehenderit.",
    },
    {
      date: "February 2006",
      title: "Website Launched",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. veniam libero facilis minus reprehenderit.",
    },
    {
      date: "March 2016",
      title: "Made 100+ Themes",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. veniam libero facilis minus reprehenderit.",
    },
    {
      date: "April 2021",
      title: "Launch Project",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. veniam libero facilis minus reprehenderit.",
    },
    {
      date: "April 2021",
      title: "Launch Project",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. veniam libero facilis minus reprehenderit.",
    },
    {
      date: "April 2021",
      title: "Launch Project",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. veniam libero facilis minus reprehenderit.",
    },
    {
      date: "April 2021",
      title: "Sohel Project",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. veniam libero facilis minus reprehenderit.",
    },
  ];

  return (
    <section className="items-center py-24 bg-[#f0f2f9] font-poppins dark:bg-primary dark:bg-opacity-50">
      <div className="justify-start max-w-6xl px-4 py-4 mx-auto lg:py-8 md:px-6">
        <div className="max-w-xl mx-auto">
          <div className="text-start ">
            <div className="relative flex flex-col items-center">
              <h1 className="text-xl font-bold leading-tight dark:text-gray-300">
                Ideation & Strategy Process
              </h1>
              <div className="flex w-24 mt-1 mb-10 overflow-hidden rounded">
                <div className="flex-1 h-2 bg-blue-200"></div>
                <div className="flex-1 h-2 bg-blue-400"></div>
                <div className="flex-1 h-2 bg-blue-600"></div>
              </div>
            </div>
            <h4 className="mb-16 text-base sm:text-2xl text-center text-gray-500 dark:text-white">
              Our ideation and strategy process is focused on turning startup
              ideas into successful businesses
            </h4>
          </div>
        </div>
        <div className="w-full mx-auto lg:max-w-3xl">
          {timelineItems.map((item, index) => (
            <TimelineItem key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
