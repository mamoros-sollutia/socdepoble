import React from 'react';

const Avatar = ({ src, name, role, size = 40, className = '' }) => {
  const initials = (name || role || 'SP')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'SP';

  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden rounded-full bg-gray-200 text-gray-700 font-black shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      {src ? (
        <img
          src={src}
          alt={name || role || 'Avatar'}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : (
        <span className="select-none text-[0.72em] leading-none">{initials}</span>
      )}
    </div>
  );
};

export default Avatar;

