
import Nws1 from "../../../assets/image/News/Nws1.png";
import Nws2 from "../../../assets/image/News/Nws2.png";
import Nws3 from "../../../assets/image/News/Nws3.png";
import Nws4 from "../../../assets/image/News/Nws4.png";
import Nws5 from "../../../assets/image/News/Nws5.png";
import Nws6 from "../../../assets/image/News/Nws6.png";
import Nws7 from "../../../assets/image/News/Nws7.png";
import Nws8 from "../../../assets/image/News/Nws8.png";


export default function NewsHome(){
    const newsData = [
{
img: Nws1,
title: "Ferrari Dominates the Racing Track",
content: "Ferrari showcases incredible speed and precision on the Formula racing circuit, proving once again why it remains one of the most legendary motorsport brands."
},
{
img: Nws2,
title: "Inside the Ferrari Driving Experience",
content: "Driving a Ferrari offers unmatched excitement with a perfectly engineered steering system designed for ultimate performance and control."
},
{
img: Nws3,
title: "Ferrari Showroom Innovation",
content: "Ferrari introduces a modern luxury showroom concept, blending design and technology to deliver a unique customer experience."
},
{
img: Nws4,
title: "The Legendary Ferrari Emblem",
content: "The iconic prancing horse symbol represents speed, heritage, and Italian engineering excellence recognized worldwide."
},
{
img: Nws5,
title: "Ferrari Customization Studio",
content: "Ferrari allows customers to personalize their supercars with exclusive colors, materials, and interior designs."
},
{
img: Nws6,
title: "Ferrari Reveals New Supercar",
content: "Ferrari unveils a powerful new supercar featuring advanced aerodynamics and cutting-edge performance technology."
},
{
img: Nws7,
title: "Classic Ferrari on Open Roads",
content: "A classic Ferrari demonstrates timeless style and thrilling performance while cruising along scenic mountain roads."
},
{
img: Nws8,
title: "Precision Inside Ferrari Cockpit",
content: "Ferrari cockpits combine luxury and advanced digital technology, offering drivers the perfect balance of control and comfort."
}
];

    return(
        <div className="relative top-[35rem] bg-[#171717] w-full pb-10">
            <div className="flex flex-col items-center pt-10">
                <h1 className="text-5xl font-bebas text-white">LATEST NEWS</h1>
                <p className="text-md font-roboto text-center pt-2 w-1/3 text-white">Stay updated with the latest news and updates from the world of supercars. Explore our news section for exciting articles, announcements, and insights into the automotive industry.</p>
            </div>
            <div className="relative mt-6">
                <button
                    type="button"
                    onClick={() => {
                        const el = document.getElementById('news-carousel');
                        if (el) el.scrollBy({ left: -el.clientWidth, behavior: 'smooth' });
                    }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/50 hover:bg-white/20 text-black rounded-full border-black border-2 w-10 h-10 flex items-center justify-center"
                    aria-label="previous"
                >
                    ‹
                </button>

                <div id="news-carousel" className="overflow-hidden">
                    <div className="flex gap-6 px-6 py-8">
                        {newsData.map((item, i) => (
                            <article
                                key={i}
                                className="flex-none w-1/2 sm:w-1/3 md:w-1/4 bg-white/5 border border-white/10 rounded-lg p-4 text-white"
                            >
                                <div className="h-64 w-full bg-gray-700 rounded-md mb-3 overflow-hidden">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                                <p className="text-sm text-white/80 line-clamp-3">
                                    {item.content}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        const el = document.getElementById('news-carousel');
                        if (el) el.scrollBy({ left: el.clientWidth, behavior: 'smooth' });
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/50 text-black font-bold hover:bg-white/20 border-black border-2 rounded-full w-10 h-10 flex items-center justify-center"
                    aria-label="next"
                >
                    ›
                </button>
            </div>

        </div>

    )
} 