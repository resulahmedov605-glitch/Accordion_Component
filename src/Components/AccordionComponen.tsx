import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const AccordionComponent = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="w-full max-w-300 h-200 bg-gray-300 rounded-lg p-8">
      <p className="text-2xl font-bold mb-6 text-center">Accordion Component</p>

      <div className="w-full max-w-3xl mx-auto space-y-4">
        <div
          className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-all"
          onClick={() => setOpenIndex(prev => (prev === 0 ? null : 0))}
        >
          <span className="text-lg font-semibold text-gray-900 text-left">
            What is an Accordion Component?
          </span>
          <ChevronDown
            size={20}
            className={`text-gray-600 transition-transform duration-200 size-6 ${
              openIndex === 0 ? "rotate-180" : ""
            }`}
          />
        </div>
        <p className={`bg-gray-50 px-4 py-3 text-gray-600 border-t rounded-b-lg transition-all -mt-4 ${
          openIndex === 0 ? "" : "hidden"
        }`}>
          An accordion component is a UI element that allows users to expand and collapse sections of content.
        </p>

        <div
          className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-all"
          onClick={() => setOpenIndex(prev => (prev === 1 ? null : 1))}
        >
          <span className="text-lg font-semibold text-gray-900 text-left flex-1">
            How does it work?
          </span>
          <ChevronDown
            size={20}
            className={`text-gray-600 transition-transform size-6 ${
              openIndex === 1 ? "rotate-180" : ""
            }`}
          />
        </div>
        <p className={`bg-gray-50 px-4 py-3 text-gray-600 border-t rounded-b-lg transition-all -mt-4 ${
          openIndex === 1 ? "" : "hidden"
        }`}>
          It works by toggling the visibility of content sections when clicked. Only one section can be open at a time.
        </p>

        <div
          className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-all"
          onClick={() => setOpenIndex(prev => (prev === 2 ? null : 2))}
        >
          <span className="text-lg font-semibold text-gray-900 text-left flex-1">
            What are the benefits of using an Accordion Component?
          </span>
          <ChevronDown
            size={20}
            className={`text-gray-600 transition-transform size-6 ${
              openIndex === 2 ? "rotate-180" : ""
            }`}
          />
        </div>
        <p className={`bg-gray-50 px-4 py-3 text-gray-600 border-t rounded-b-lg transition-all -mt-4 ${
          openIndex === 2 ? "" : "hidden"
        }`}>
          Benefits include saving space, improving readability, and providing a better user experience when dealing with large amounts of content.
        </p>

        <div
          className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-all"
          onClick={() => setOpenIndex(prev => (prev === 3 ? null : 3))}
        >
          <span className="text-lg font-semibold text-gray-900 text-left flex-1">
            Can I customize the Accordion Component?
          </span>
          <ChevronDown
            size={20}
            className={`text-gray-600 transition-transform size-6 ${
              openIndex === 3 ? "rotate-180" : ""
            }`}
          />
        </div>
        <p className={`bg-gray-50 px-4 py-3 text-gray-600 border-t rounded-b-lg transition-all -mt-4 ${
          openIndex === 3 ? "" : "hidden"
        }`}>
          Yes, you can customize colors, animations, spacing, and behavior to match your design requirements.
        </p>
      </div>
    </div>
  );
};

export default AccordionComponent;