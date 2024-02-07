import featuresData from "./Feature/FeatureData";
import SingleFeature from "./Feature/SingleFeature";
import SectionTitle from "./../../../Components/SectionTittle";
import AboutSectionOne from "./AnotherAbout";

const About = () => {
  return (
    <>
      <section id="about" className="py-16 dark:bg-[#0b113a] md:py-20 lg:py-28">
        <div className="container">
          <SectionTitle
            title="Our Services"
            paragraph="We specialize in providing innovative solutions and services tailored to meet diverse needs and challenges, ensuring optimal outcomes for our clients."
            center
          />

          <div className="grid grid-cols-1 gap-x-12 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
            {featuresData.map((feature) => (
              <SingleFeature key={feature.id} feature={feature} />
            ))}
          </div>
        </div>
      </section>
      <section><AboutSectionOne></AboutSectionOne></section>
    </>
  );
};

export default About;
