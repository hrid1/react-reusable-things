"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react"; // Example icon library

// Define the shape of your options
interface SelectOption {
  value: string;
  label: string;
}

// Define the component props
interface SelectProps {
  options: SelectOption[];
  placeholder?: string;
  value: SelectOption | null;
  onChange: (value: SelectOption) => void;
  className?: string;
}

const CustomSelect: React.FC<SelectProps> = ({
  options,
  placeholder = "Select an option",
  value,
  onChange,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (option: SelectOption) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={selectRef}>
      {/* Select Display Button */}
      <button
        type="button"
        className="flex justify-between items-center w-full px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className={value ? "text-gray-800" : "text-gray-500"}>
          {value ? value.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transform transition-transform ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* Dropdown Options */}
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-xl max-h-60 overflow-y-auto">
          {options.map((option) => (
            <div
              key={option.value}
              className={`px-4 py-2 text-sm cursor-pointer hover:bg-blue-100 ${
                value?.value === option.value
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-gray-900"
              }`}
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
// ==================example========================

// const sampleOptions = [
//   { value: 'option1', label: 'First Choice' },
//   { value: 'option2', label: 'Second Choice' },
//   { value: 'option3', label: 'Third Choice' },
//   { value: 'option4', label: 'Another Option' },
// ];

// export default function HomePage() {
//   const [selectedItem, setSelectedItem] = useState<typeof sampleOptions[0] | null>(null);

//   return (
//     <div className="p-8 max-w-sm mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Custom Select Demo</h1>

//       <Select
//         options={sampleOptions}
//         placeholder="Choose an Item"
//         value={selectedItem}
//         onChange={setSelectedItem}
//         className="mb-4" // Optional: add margin with Tailwind utility prop
//       />

//       <p className="mt-4 text-gray-700">
//         Selected Value:
//         <span className="font-semibold ml-1">
//           {selectedItem ? selectedItem.label : 'None'}
//         </span>
//       </p>
//     </div>
//   );
// }
