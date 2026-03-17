import { useContext } from "react";
import BannerHome from "../components/home/bannerHome/BannerHome.jsx";
import ContentDetail from "../components/home/contentDetail/ContentDetail.jsx";
import SliderHome from "../components/home/sliderHome/SliderHome.jsx";
import SpecialSeri from "../components/home/specialSeri/SpecialSeri.jsx";
import { Context } from "../components/Context.jsx";
import NewsHome from "../components/home/newsHome/NewsHome.jsx";
import PreFooterHome from "../components/home/prefooterHome/preFooterHome.jsx";

export default function Home() {
  const { showProfile, updateProfile } = useContext(Context);

  return (
    <div className="flex flex-col">
      <BannerHome />
      <div className={showProfile === false && updateProfile === true ? "hidden" : showProfile === true && updateProfile === false ? "hidden" : ""}>
        <SliderHome />
        <SpecialSeri />
        <ContentDetail />
        <NewsHome />
        <PreFooterHome />
      </div>
    </div>
  )
}