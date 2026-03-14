import { BadgeCheck } from "lucide-react";
import type { Iexperience, IexperienceItem } from "../types/experience";

function Experience({ heading, items }: Iexperience) {
  return (
    <div className="w-[90%] md:w-full max-w-4xl mx-auto">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-2">
          {heading}
        </h2>
          <div className="bg-white shadow-md rounded-xl p-5 flex flex-col gap-4 border-l-4 border-blue-500">
            {items.map((item, index) => (
              <ExperienceItem
                key={index}
                heading={item.heading}
                explain={item.explain}
                items={item.items}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
export default Experience;

function ExperienceItem({ heading, explain, items }: IexperienceItem) {
  return (
    <span>
      <h3 className="font-semibold text-lg text-gray-800 flex items-center gap-2">
        <BadgeCheck className="text-white fill-primary" />
        {heading}
      </h3>
      <p className="text-gray-600 mt-1 pl-8">{explain}</p>
      {items?.map((item, index) => (
        <>
        <h3 key={index} className="font-semibold text-lg text-gray-800 flex items-center pl-8 mt-4">
          {item.heading}
        </h3>
        <p className="text-gray-600 mt-1 pl-8">
            {item.explain}
          </p></>
      ))}
    </span>
  );
}
