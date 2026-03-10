import BannerHome from "./bannerHome/BannerHome.jsx";
import ContentDetail from "./contentDetail/ContentDetail.jsx";
import SliderHome from "./sliderHome/SliderHome.jsx";
import SpecialSeri from "./specialSeri/SpecialSeri.jsx";

export default function Home() {

  return(
    <div className="flex flex-col">
      <BannerHome/>
      <SliderHome/>
      <SpecialSeri/>
      <ContentDetail/>
    </div>
  )
}