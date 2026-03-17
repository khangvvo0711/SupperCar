import React from "react";
import video3 from '../assets/video/Lambor-Countach LPI 800-4.mp4';
import Nws6 from "../assets/image/News/Nws6.png";
import Nws7 from "../assets/image/News/Nws7.png";
import Nws8 from "../assets/image/News/Nws8.png";
export default function About() {
    const news = [Nws6, Nws7, Nws8]
    return (
        <div className="bg-[#171717] text-white relative">

            {/* HERO SECTION */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">

                {/* VIDEO BACKGROUND */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute w-full h-full object-cover"
                >
                    <source
                        src={video3}
                        type="video/mp4"
                    />
                </video>

                {/* OVERLAY DARK */}
                <div className="absolute inset-0 bg-black opacity-50"></div>

                {/* CONTENT */}
                <div className="relative z-10 text-center px-6">
                    <h1 className="text-8xl md:text-9xl uppercase tracking-widest font-bebas">
                        SuperCar
                    </h1>

                    <p className="mt-6 text-gray-300 max-w-2xl mx-auto text-3xl font-bebas">
                        Power. Speed. Emotion.
                    </p>
                </div>

            </section>

            {/* STORY SECTION */}
            <section className="py-24 px-6 font-bebas md:px-20 text-lg grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-7xl mb-6 uppercase">
                        Our Legacy
                    </h2>
                    <p className="text-gray-400 leading-relaxed">
                        At SuperCar 2KTEAM, we don't just showcase cars — we curate a world
                        where engineering meets art. Inspired by iconic brands, our mission
                        is to deliver the ultimate driving fantasy.
                    </p>

                    <p className="text-gray-500 mt-4">
                        Every vehicle represents innovation, performance, and an obsession
                        with perfection. From roaring engines to aerodynamic excellence —
                        this is where dreams accelerate.
                    </p>
                </div>

                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1493238792000-8113da705763"
                        className="rounded-xl shadow-2xl"
                        alt=""
                    />
                </div>
            </section>

            {/* STATS */}
            <section className="py-20 bg-[#111] grid grid-cols-2 md:grid-cols-4 text-center gap-10">
                {[
                    { number: "500+", label: "Supercars" },
                    { number: "120+", label: "Brands" },
                    { number: "10K+", label: "Customers" },
                    { number: "24/7", label: "Support" },
                ].map((item, i) => (
                    <div key={i}>
                        <h3 className="text-5xl font-bebas text-red-500">
                            {item.number}
                        </h3>
                        <p className="text-gray-400 font-bebas text-2xl text-center mt-2">{item.label}</p>
                    </div>
                ))}
            </section>
 <section className="py-24 px-6 md:px-20 text-center">
    
                <h2 className="text-7xl font-bebas uppercase mb-10">
                    Our Philosophy
                </h2>

                <p className="max-w-3xl mx-auto text-gray-400 text-lg font-bebas leading-relaxed">
                    We believe a supercar is more than a machine — it's a statement.
                    A reflection of ambition, precision, and fearless innovation.
                    Every line, every curve, every roar is crafted to awaken emotion.
                </p>
            </section>
            {/* EXPERIENCE SECTION */}
            <section className="pb-24 pt-10 px-6 md:px-20 grid md:grid-cols-2 gap-12 items-center">

                <div className="relative">
                    <img
                        src="https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/face_react/beyond/2024/img_beyond.jpg"
                        className="rounded-xl shadow-2xl h-2/3 w-3/4 object-cover"
                        alt=""
                    />
                </div>

                <div>
                    <h2 className="text-7xl font-bebas mb-6 uppercase">
                        Feel The Power
                    </h2>
                    <p className="text-gray-400 text-lg font-bebas leading-relaxed">
                        Step into a world where adrenaline meets elegance.
                        Our platform connects you to the most elite machines ever built.
                    </p>

                    <p className="text-gray-500 text-lg font-bebas mt-4">
                        Whether you're chasing speed or luxury — your journey starts here.
                    </p>

                    <button className="mt-8 px-8 pb-3 bg-red-600 hover:bg-red-700 transition rounded-md pt-3.5 uppercase tracking-wide font-bebas">
                        Explore Now
                    </button>
                </div>

            </section>
           



            {/* CTA FINAL */}
            <section className="relative h-[75vh] flex items-center justify-center text-center">
                <img
                    src="https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/face_react/ad_personam/2024/gallery/ad_personam_01.jpg"
                    className="absolute w-full h-full object-cover opacity-30"
                    alt=""
                />

                <div className="relative z-10">
                    <h2 className="text-7xl font-bebas uppercase mb-6">
                        Ready To Drive Your Dream?
                    </h2>
                    <button className="px-10 pb-3 pt-4 font-bebas bg-white text-black hover:bg-gray-200 transition text-2xl uppercase tracking-wide rounded-md">
                        Book Test Drive
                    </button>
                </div>
            </section>

            <section className="bg-[#171717] py-24 px-6 md:px-20">
                <h2 className="text-7xl font-bebas uppercase text-center mb-16">
                    Gallery
                </h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {news.map((img, i) => (
                        <div key={i} className="overflow-hidden rounded-xl group">
                            <img
                                src={img}
                                className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
                                alt=""
                            />
                        </div>
                    ))}
                </div>
            </section>
            <section className="py-24 px-6 md:px-20 absolute h-[38rem] -bottom-[38rem] bg-[#111] w-full">
                <h2 className="text-7xl font-bebas uppercase text-center mb-16">
                    Craftsmanship
                </h2>

                <div className="grid md:grid-cols-3 gap-10 font-bebas text-lg text-center">
                    {[
                        {
                            title: "Design",
                            desc: "Aggressive yet elegant. Every curve is aerodynamic perfection.",
                        },
                        {
                            title: "Performance",
                            desc: "Engineered for extreme speed and ultimate control.",
                        },
                        {
                            title: "Innovation",
                            desc: "Technology that pushes beyond limits.",
                        },
                    ].map((item, i) => (
                        <div key={i} className="group">
                            <h3 className="text-3xl font-bebas text-red-500 group-hover:scale-110 transition">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 mt-4">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}