import React, { useState } from 'react';
import SearchBar from './SearchBar';

const foodItems = [
  { id: 1, name: 'Pizza', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 2, name: 'Burger', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=1115&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 3, name: 'Sushi', image: 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?q=80&w=1188&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
];

const FoodList = () => {
  const [search, setSearch] = useState('');

  const filtered = foodItems.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <SearchBar onSearch={setSearch} />
      <div className="row">
        {filtered.map(item => (
          <div key={item.id} className="col-md-4 mb-4">
            <div className="card">
              <React.Suspense fallback={<div>Loading...</div>}>
                <img
                  src={item.image}
                  loading="lazy"
                  className="card-img-top"
                  alt={item.name}
                />
              </React.Suspense>
              <div className="card-body">
                <h5>{item.name}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodList;