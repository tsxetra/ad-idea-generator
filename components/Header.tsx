import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 md:p-6">
      <h1 className="text-4xl md:text-5xl font-bold text-amber-400" style={{ fontFamily: 'Georgia, serif' }}>
        Ad Angle Generator
      </h1>
      <p className="text-zinc-400 mt-2 text-md md:text-lg">
        Turn your product into a story. Uncover the emotional hooks that sell.
      </p>
    </header>
  );
};

export default Header;