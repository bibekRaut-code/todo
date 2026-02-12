import React from 'react';


export default function InfoCard({ data }) {
  console.log(data);
  
  return (
    <>
      {data.map((item, index) => (
        <div
          key={index}
          className="mt-12 p-6 w-80 border-b-2 border-black rounded-lg bg-gray-100 shadow-md"
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Personal Info</h2>
          <ul className="space-y-2 text-gray-700">
            <li>
              <span className="font-medium">Name:</span> {item.name}
            </li>
            <li>
              <span className="font-medium">Duration:</span> {item.duration} days
            </li>
          </ul>
        </div>
      ))}
    </>
  );
}
