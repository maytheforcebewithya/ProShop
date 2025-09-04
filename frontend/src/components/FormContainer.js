import React from 'react';

const FormContainer = ({ children }) => (
  <div className="max-w-lg mx-auto mt-12 bg-gradient-to-br from-white/80 to-white/60 backdrop-blur-sm p-8 rounded-xl shadow-2xl border border-gray-200">
    {children}
  </div>
);

export default FormContainer;
