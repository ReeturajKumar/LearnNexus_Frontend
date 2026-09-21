/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";

const webinars = [
  {
    title: "Google Cloud Next 2025",
    url: "https://developers.google.com/events",
    source: "Google Developer Events",
    status: "upcoming",
    image: "https://www.valtech.com/globalassets/00-global/02-images/10-events/2024-events/meet-valtech-at-google-cloud-next-25/google-next-25---initial--lp-navigation1.png",
    description: "Connect with industry luminaries and network with peers from around the world. Next is where leading minds come together to share what they’re creating."
  },
  {
    title: "Aspen Technology India",
    url: "https://www.aspentech.com/en/events-listing",
    source: "Aspen Technology India",
    status: "upcoming",
    image: "https://d2n4wb9orp1vta.cloudfront.net/cms/brand/vm/2021-vm/emerson_aspentech.jpg;maxWidth=1200",
    description: "AspenTech is a global asset management software leader, providing enterprise asset performance management, asset performance monitoring, and asset optimization solutions."
  },
  {
    title: "Institute of Electrical and Electronics E...",
    url: "https://innovate.ieee.org/free-webinars-from-ieee/",
    source: "IEEE Webinars",
    image: "https://engg.cambridge.edu.in/wp-content/uploads/2023/06/IEEE-scaled.jpg",
    description: "The Institute of Electrical and Electronics Engineers is an American 501 public charity for electrical engineering, electronics engineering, and other related disciplines."
  },
];

const Webinars = () => {
  return (
    <section className="w-full max-w-7xl mx-auto pt-6 sm:pt-8 min-[768px]:pt-8 lg:pt-10 pb-12 sm:pb-16 lg:pb-20 px-3 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="w-full text-center max-w-3xl mx-auto mb-5 sm:mb-8 lg:mb-10 font-sans px-2">
        <h2 className="text-xl sm:text-2xl min-[768px]:text-2xl lg:text-4xl font-extrabold tracking-tight text-black leading-tight">
          Upcoming & <span className="text-brand-sage">Live Webinars</span>
        </h2>
        <p className="text-xs sm:text-sm lg:text-base text-slate-custom font-medium mt-1 sm:mt-1.5">
          Stay ahead in tech with expert-led sessions.
        </p>
      </div>

      {/* Webinars Cards Grid: 1 col on mobile, 2 cols on 768px+, 3 cols on 1000px+ */}
      <div className="grid grid-cols-1 min-[768px]:grid-cols-2 lg:grid-cols-3 gap-4 min-[768px]:gap-5 lg:gap-6 items-stretch">
        {webinars.map((webinar, index) => (
          <div
            key={index}
            className="rounded-2xl sm:rounded-3xl p-3.5 min-[768px]:p-4 lg:p-5 bg-white border border-gray-200 hover:border-transparent hover:shadow-lg w-full flex flex-col justify-between transition-all duration-300 group"
          >
            <div>
              <div className="overflow-hidden rounded-xl bg-gray-100">
                <img 
                  src={webinar.image} 
                  alt={webinar.title} 
                  className="w-full h-32 min-[768px]:h-36 lg:h-40 object-cover rounded-xl bg-gray-100"
                />
              </div>
              <div className="mt-2.5 min-[768px]:mt-3">
                <h3 className="text-base min-[768px]:text-lg lg:text-xl font-bold font-sans text-black truncate">{webinar.title}</h3>
              </div>
              <p className="text-brand-sage text-xs sm:text-xs min-[768px]:text-xs lg:text-sm font-bold mt-0.5 sm:mt-1 font-sans">{webinar.source}</p>
              <p className="text-slate-custom text-xs sm:text-xs lg:text-sm mt-1.5 sm:mt-2 font-sans line-clamp-2 min-[768px]:line-clamp-2 lg:line-clamp-3 leading-relaxed">{webinar.description}</p>
            </div>
            <Link
              href={webinar.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 min-[768px]:mt-4 block text-center bg-brand-sage hover:bg-sage-hover text-white font-bold font-sans px-4 py-2 sm:py-2 min-[768px]:py-2 lg:py-2.5 rounded-xl transition duration-200 text-xs sm:text-xs lg:text-sm"
            >
              Join Now
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Webinars;
