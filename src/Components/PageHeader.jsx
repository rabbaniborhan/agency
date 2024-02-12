import { useTheme } from "next-themes";

const PageHeader = () => {
  const { theme } = useTheme();

  return (
    <div>
      <div className="relative ">
        {theme === "dark" ? (
          <img
            src="https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
            className="absolute inset-0 h-full w-full object-cover"
            alt=""
          />
        ) : null}
        <div className="relative py-14 bg-white dark:bg-[#090e34] dark:bg-opacity-90 bg-opacity-90">
          <svg
            className="absolute inset-x-0 -bottom-1 text-[#f0f2f9] dark:text-primary"
            viewBox="0 0 1160 163"
          >
            <path
              fill="currentColor"
              d="M-164 13L-104 39.7C-44 66 76 120 196 141C316 162 436 152 556 119.7C676 88 796 34 916 13C1036 -8 1156 2 1216 7.7L1276 13V162.5H1216C1156 162.5 1036 162.5 916 162.5C796 162.5 676 162.5 556 162.5C436 162.5 316 162.5 196 162.5C76 162.5 -44 162.5 -104 162.5H-164V13Z"
            ></path>
          </svg>
          <div className="relative mx-auto overflow-hidden px-4 py-16 sm:max-w-xl md:max-w-full md:px-24 lg:max-w-screen-xl lg:px-8 lg:py-20">
            <div className="flex flex-col items-center justify-between xl:flex-row">
              <div className="mb-12 w-full max-w-xl xl:mb-0 xl:w-7/12 xl:pr-16">
                <h2 className="mb-6 max-w-lg font-sans text-3xl font-bold tracking-tight text-black dark:text-white sm:text-7xl sm:leading-none">
                  Ideation & Strategy
                </h2>
                <p className="mb-4 max-w-xl text-base text-black dark:text-gray-200 md:text-lg">
                  Our team specializes in helping startups ideate and develop
                  strategies to turn their ideas into successful businesses.
                </p>
                <a
                  href="/"
                  aria-label=""
                  className="inline-flex items-center font-semibold tracking-wider text-black dark:text-white transition-colors duration-200 "
                >
                  Learn more
                  <svg
                    className="ml-2 inline-block w-3"
                    fill="currentColor"
                    viewBox="0 0 12 12"
                  >
                    <path d="M9.707,5.293l-5-5A1,1,0,0,0,3.293,1.707L7.586,6,3.293,10.293a1,1,0,1,0,1.414,1.414l5-5A1,1,0,0,0,9.707,5.293Z"></path>
                  </svg>
                </a>
              </div>
              <div className="w-full max-w-xl xl:w-5/12 xl:px-8"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
