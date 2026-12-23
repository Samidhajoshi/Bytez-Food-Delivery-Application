import React, { useContext } from 'react'
import './FoodDisplay.css'
import FoodItem from "../FoodItem/FoodItem.jsx"
import { StoreContext } from '../../context/Storecontext'

const FoodDisplay = ({ category }) => {
    const { food_list, searchQuery, url } = useContext(StoreContext);

    const filteredList = food_list.filter((item) => {
        const matchesCategory = !category || category === "All" || item.category === category;
        const matchesSearch = !searchQuery || item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className='food-display' id='food-display'>
            <h2>Can you Smell it?</h2>
            {filteredList.length === 0 ? (
                <p className="food-display-empty">No items found. Try a different search or category.</p>
            ) : (
                <div className="food-display-list">
                    {filteredList.map((item) => (
                        <FoodItem
                            key={item._id}
                            id={item._id}
                            name={item.name}
                            description={item.description}
                            price={item.price}
                            image={`${url}/images/${item.image}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default FoodDisplay;