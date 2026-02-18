// src/components/ServiceCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function ServiceCard({ title, icon, description, to }) {
  return (
    <Link to={to} className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center transition-transform transform hover:scale-105 hover:shadow-xl">
      <div className="text-4xl text-[#0054a6] mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-800">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </Link>
  );
}