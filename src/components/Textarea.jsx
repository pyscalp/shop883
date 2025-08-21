import React from 'react';

const Textarea = React.forwardRef(({ label, name, error, ...props }, ref) => {
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-gray-700 text-sm font-bold mb-2">
          {label}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        ref={ref}
        rows="4"
        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
        {...props}
      ></textarea>
      {error && <p className="text-red-500 text-xs italic mt-1">{error}</p>}
    </div>
  );
});

Textarea.displayName = 'Textarea'; // Add display name for forwardRef
export default Textarea;