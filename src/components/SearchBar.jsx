import React from 'react';

const SearchBar = ({ onSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search food..."
      className="form-control mb-3"
      onChange={(e) => onSearch(e.target.value)}
    />
  );
};

export default SearchBar;