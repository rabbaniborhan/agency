import featuresData from "./Feature/FeatureData";
import SingleFeature from "./Feature/SingleFeature";
import SectionTitle from "./../../../Components/SectionTittle";
import AboutSectionOne from "./AnotherAbout";

const About = () => {
  return (
    <>
      <section id="about" className="py-16 dark:bg-[#0b113a] bg-bg md:py-20 lg:py-28">
        <div className="container">
          <SectionTitle
            title="Our Services"
            paragraph="Empowering success through tailored solutions. Innovative services address diverse challenges, delivering transformative outcomes for unparalleled client satisfaction and growth."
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
