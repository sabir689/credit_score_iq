import Navbar from "../../shared/Navbar";
import FAQAndCTASection from "./FAQAndCTASection";
import FeaturesSection from "./FeaturesSection";
import HeroBanner from "./HeroBanner";
import LogoSlider from "./LogoSlider";
import UtilityBenefits from "./UtilityBenefits";


const home = () => {
    return (
        <div >
            <Navbar></Navbar>
            <HeroBanner></HeroBanner>
            <LogoSlider></LogoSlider>
            <FeaturesSection></FeaturesSection>
            <UtilityBenefits></UtilityBenefits>
            <FAQAndCTASection></FAQAndCTASection>


        </div>
    );
};

export default home;