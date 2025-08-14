import { useState } from "react";
import PageHeader from "../../Components/PageHeader";

const Portfolio = () => {
  const [showCard, setShowCard] = useState("all");

  const handleProject = (category) => {
    setShowCard(category);
  };

  return (
    <>
      <PageHeader />
      <section className="pt-10 pb-12 sm:pt-[20px] bg-bg dark:bg-primary">
        <div className="container mx-auto">
          <div className="flex flex-wrap -mx-4">
            <div className="w-full px-4">
              <div className="mx-auto mb-[60px] max-w-[510px] text-center">
                <span className="text-primary dark:text-white mb-2 block text-lg font-semibold">
                  Our Portfolio
                </span>
                <h2 className="text-primary dark:text-white mb-3 text-3xl leading-[1.208] font-bold sm:text-4xl md:text-[40px]">
                  Our Recent Projects
                </h2>
                <p className="text-body-color text-base dark:text-dark-6">
                  There are many variations of passages of Lorem Ipsum available
                  but the majority have suffered alteration in some form.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full flex flex-wrap justify-center -mx-4">
            <div className="w-full px-4">
              <ul className="flex flex-wrap justify-center mb-12 space-x-1">
                <li className="mb-1">
                  <button
                    onClick={() => handleProject("all")}
                    className={`inline-block rounded-lg py-2 px-5 text-center text-base font-semibold transition md:py-3 lg:px-8 ${
                      showCard === "all"
                        ? "activeClasses bg-secondary text-white"
                        : "inactiveClasses text-body-color dark:text-dark-6 hover:bg-primary hover:text-white"
                    }`}
                  >
                    All Projects
                  </button>
                </li>
                <li className="mb-1">
                  <button
                    onClick={() => handleProject("branding")}
                    className={`inline-block rounded-lg py-2 px-5 text-center text-base font-semibold transition md:py-3 lg:px-8 ${
                      showCard === "branding"
                        ? "activeClasses bg-secondary text-white"
                        : "inactiveClasses text-body-color dark:text-dark-6 hover:bg-primary hover:text-white"
                    }`}
                  >
                    Branding
                  </button>
                </li>
                <li className="mb-1">
                  <button
                    onClick={() => handleProject("design")}
                    className={`inline-block rounded-lg py-2 px-5 text-center text-base font-semibold transition md:py-3 lg:px-8 ${
                      showCard === "design"
                        ? "activeClasses bg-secondary text-white"
                        : "inactiveClasses text-body-color dark:text-dark-6 hover:bg-primary hover:text-white"
                    }`}
                  >
                    Design
                  </button>
                </li>
                <li className="mb-1">
                  <button
                    onClick={() => handleProject("marketing")}
                    className={`inline-block rounded-lg py-2 px-5 text-center text-base font-semibold transition md:py-3 lg:px-8 ${
                      showCard === "marketing"
                        ? "activeClasses bg-secondary text-white"
                        : "inactiveClasses text-body-color dark:text-dark-6 hover:bg-primary hover:text-white"
                    }`}
                  >
                    Marketing
                  </button>
                </li>
                <li className="mb-1">
                  <button
                    onClick={() => handleProject("development")}
                    className={`inline-block rounded-lg py-2 px-5 text-center text-base font-semibold transition md:py-3 lg:px-8 ${
                      showCard === "development"
                        ? "activeClasses bg-secondary text-white"
                        : "inactiveClasses text-body-color dark:text-dark-6 hover:bg-primary hover:text-white"
                    }`}
                  >
                    Development
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap -mx-4">
            <PortfolioCard
              ImageHref="https://res.cloudinary.com/dm7swxrr2/image/upload/v1755166644/branding_ppvl6x.jpg"
              category="Branding"
              title="Creative Agency"
              button="View Details"
              buttonHref="/portfolio-details/a"
              showCard={showCard}
            />
            <PortfolioCard
              ImageHref="https://res.cloudinary.com/dm7swxrr2/image/upload/v1755166623/marketing_zamlyy.avif"
              category="marketing"
              title="Creative Agency"
              button="View Details"
              buttonHref="/portfolio-details/a"
              showCard={showCard}
            />
            <PortfolioCard
              ImageHref="https://res.cloudinary.com/dm7swxrr2/image/upload/v1755166623/marketing_zamlyy.avif"
              category="marketing"
              title="Creative Agency"
              button="View Details"
              buttonHref="/portfolio-details/a"
              showCard={showCard}
            />
            <PortfolioCard
              ImageHref="https://res.cloudinary.com/dm7swxrr2/image/upload/v1755166626/development_v3a8rc.jpg"
              category="Development"
              title="Creative Agency"
              button="View Details"
              buttonHref="/portfolio-details/a"
              showCard={showCard}
            />
            <PortfolioCard
              ImageHref="https://res.cloudinary.com/dm7swxrr2/image/upload/v1755166623/design_z3uxeq.jpg"
              category="Design"
              title="Creative Agency"
              button="View Details"
              buttonHref="/portfolio-details/a"
              showCard={showCard}
            />
            <PortfolioCard
              ImageHref="https://res.cloudinary.com/dm7swxrr2/image/upload/v1755166623/marketing_zamlyy.avif"
              category="Marketing"
              title="Creative Agency"
              button="View Details"
              buttonHref="/portfolio-details/a"
              showCard={showCard}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Portfolio;

const PortfolioCard = ({
  showCard,
  category,
  ImageHref,
  title,
  button,
  buttonHref,
}) => {
  return (
    <>
      <div
        className={`w-full px-4 md:w-1/2 xl:w-1/3 ${
          showCard === "all" || showCard === category.toLowerCase()
            ? "block"
            : "hidden"
        }`}
      >
        <div className="relative mb-12">
          <div className="overflow-hidden rounded-[10px]">
            <img src={ImageHref} alt="portfolio" className="w-full" />
          </div>
          <div className="relative z-10 mx-7 -mt-20 rounded-lg bg-white dark:bg-[#16215b]  dark:border-gray-700 dark:bg-dark-2 py-[34px] px-3 text-center shadow-portfolio dark:shadow-box-dark">
            <span className="text-secondary mb-2 block text-sm font-medium">
              {category}
            </span>
            <h3 className="text-dark dark:text-white mb-5 text-xl font-bold">
              {title}
            </h3>
            <a
              href={buttonHref}
              className="text-body-color dark:text-dark-6 hover:border-primary hover:bg-primary inline-block rounded-md border border-stroke dark:border-dark-3 py-[10px] px-7 text-sm font-medium transition hover:text-white"
            >
              {button}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
