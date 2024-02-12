import PageHeader from "../../Components/PageHeader";
import Tools from "../SingleService/Tools";

export default function PortfolioDetails() {
  return (
    <>
      <div>
        <PageHeader />
        <div className="dark:bg-primary bg-bg sm:px-44">
          <div className="mx-auto container w-full flex items-center md:flex-row flex-col justify-between px-6 lg:px-0">
            <div className="flex flex-col justify-start items-start lg:w-2/5 px-2 lg:px-0">
              <div>
                <p className="lg:text-sm text-xs text-gray-600 dark:text-gray-300 font-medium leading-none">
                  Kanban Software
                </p>
              </div>
              <div className="md:mt-3">
                <p className="text-gray-800 dark:text-white lg:text-4xl text-3xl font-extrabold leading-9">
                  Trello x Webber
                </p>
              </div>
              <div className="md:mt-3">
                <p className="lg:text-base text-sm leading-normal text-gray-600 dark:text-gray-300">
                  Learn how Trello has leveraged Webber to consolidate it’s
                  diverse range of services software
                </p>
              </div>
              <div className="grid grid-cols-2 mt-8 gap-y-6">
                <div>
                  <p className="text-gray-800 dark:text-white text-sm lg:text-base font-medium leading-none">
                    Industry:{" "}
                    <span className="font-semibold md:font-medium">
                      Technology
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-gray-800 dark:text-white text-sm lg:text-base font-medium leading-none">
                    Use case:{" "}
                    <span className="font-semibold md:font-medium">
                      Developer operations
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-gray-800 dark:text-white text-sm lg:text-base font-medium leading-none">
                    Since:{" "}
                    <span className="font-semibold md:font-medium">2018</span>
                  </p>
                </div>
                <div>
                  <p className="text-gray-800 dark:text-white text-sm lg:text-base font-medium leading-none">
                    Package:{" "}
                    <span className="font-semibold md:font-medium">
                      Enterprise+{" "}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center lg:w-2/5 mt-10 md:mt-0">
              <img
                className="w-5/6 rounded-lg "
                src="https://i.ibb.co/181DvLN/Project-Cover-6.png"
                alt="laptops"
              />
            </div>
          </div>
          <div className="pt-14">
            <Tools title="Technologies Used" />
          </div>
          <div className="mx-auto container w-full flex xl:flex-row flex-col justify-between items-start mt-12 px-6 lg:px-0">
            <div className="flex flex-col justify-start items-start ">
              <div>
                <h2 className="text-gray-800 dark:text-white lg:text-3xl text-2xl font-bold leading-7">
                  About the Project
                </h2>
              </div>
              <div className="mt-8">
                <p className="text-gray-800 dark:text-gray-400 lg:text-md text-md leading-loose
 ">
                  Fairtoss is a community sports betting application that allows
                  users to post their picks, compete with others, and monetize
                  their sports knowledge. The application allows users to post
                  their picks and compete with others, chat in groups and with
                  friends, monetize their sports knowledge, and access to
                  exclusive content.
                </p>
              </div>
              <div className="mt-8 w-full">
                <img
                  className="w-full rounded-xl"
                  src="https://i.ibb.co/X5br8Zg/Rectangle-44.png"
                  alt="office"
                />
              </div>
              <div className="mt-8 flex justify-start items-start flex-col">
                <div>
                  <h2 className="text-gray-800 dark:text-white lg:text-3xl text-2xl font-bold leading-7">
                    Features{" "}
                  </h2>
                </div>
                <div className="text-gray-800 dark:text-gray-400 mt-4 lg:text-base text-sm leading-normal">
                  <ul>
                    <li className="flex justify-start  items-start space-x-1 flex-row">
                      <div>-</div>
                      <div>
                        Mauris ullamcorper neque sed mauris gravida, vel mollis
                        velit molestie.
                      </div>
                    </li>
                    <li className="flex justify-start items-start space-x-1 flex-row">
                      <div>-</div>
                      <div>Donec iaculis erat in vulputate venenatis.</div>
                    </li>
                    <li className="flex justify-start items-start space-x-1 flex-row">
                      <div>-</div>
                      <div>Vestibulum et velit et metus commodo iaculis.</div>
                    </li>
                    <li className="flex justify-start items-start space-x-1 flex-row">
                      <div>-</div>
                      <div>
                        Sed et urna a felis accumsan commodo vel vel nibh.
                      </div>
                    </li>
                    <li className="flex justify-start items-start space-x-1 flex-row">
                      <div>-</div>
                      <div>
                        Praesent sollicitudin nulla non sollicitudin varius.
                      </div>
                    </li>
                    <li className="flex justify-start items-start space-x-1 flex-row">
                      <div>-</div>
                      <div>
                        Integer convallis orci sed diam volutpat feugiat.
                      </div>
                    </li>
                    <li className="flex justify-start items-start space-x-1 flex-row">
                      - Donec posuere arcu non semper maximus.
                    </li>
                  </ul>
                </div>
                <div className="mt-8 flex-col justify-start items-start">
                  <div>
                    <img
                      className="w-full"
                      src="https://i.ibb.co/S7LSZpk/Rectangle-45.png"
                      alt="girl"
                    />
                  </div>
                  <div className="mt-8">
                    <p className="text-primary dark:text-gray-400 lg:text-base text-sm leading-normal">
                      Another writing challenge can be to take the individual
                      sentences in the random paragraph and incorporate a single
                      sentence from that into a new paragraph to create a short
                      story. Unlike the random sentence generator, the sentences
                      from the random paragraph will have some connection to one
                      another so it will be a bit different. You also won't know
                      exactly how many sentences will appear in the random
                      paragraph.Another writing challenge can be to take the
                      individual sentences in the random paragraph and
                      incorporate a single sentence from that into a new
                      paragraph to create a short story. Unlike the random
                      sentence generator, the sentences from the random
                      paragraph will have some connection to one another so it
                      will be a bit different. You also won't know exactly how
                      many sentences will appear in the random paragraph.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
