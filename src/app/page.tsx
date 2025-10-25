import Header from "./Components/Header_component";
import Section1 from "./Components/section1_component";
import Section2 from "./Components/section2_component";
import Section3 from "./Components/section3_component";
import Section4 from "./Components/section4_component";
import Section5 from "./Components/section5_component";
import Footer from "./Components/footer_component";
import Image from "next/image";

export default function Home() {
    return (
        <>
            <Header />
            <Section1 />

            {/* Blur transition between Section1 and Section2 */}
                    <Image
                        src="/Ellipse 17.svg" 
                        alt="blur effect"
                        width={603}
                        height={1690}
                        className="right-0 top-0 absolute z-0"
                    />

            <Section2 />
            <Section3 />
            <Section4 />
            <Section5 />
            <Footer />
        </>
    );
}
