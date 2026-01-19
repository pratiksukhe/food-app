import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";

const RestaurantMenu = () => {
    
    const {resId} = useParams();
    const restaurantInfo = useRestaurantMenu(resId);

    const [showIndex, setShowIndex]= useState(1);
    
    if (restaurantInfo === null) return <Shimmer/>;
    console.log(restaurantInfo);
    
    const { id, name, costForTwoMessage, avgRating, cuisines}= restaurantInfo?.cards[2]?.card?.card?.info || {};
    const { itemCards} = restaurantInfo?.cards[4].groupedCard?.cardGroupMap?.REGULAR?.cards[1].card?.card;
    const categories = restaurantInfo?.cards[4].groupedCard?.cardGroupMap?.REGULAR?.cards;
    
    return (restaurantInfo === null)? <Shimmer/>: (
        <div className="text-center">
            <h1 className="font-bold my-6 text-2xl">{name}</h1>
            <p className="font-bold">{cuisines.join(", ")} - {costForTwoMessage}</p>
            
            {/** categories accordian */}
            {categories.map((category, index)=> 
                // Control component
                <RestaurantCategory 
                    key={index} 
                    data={category?.card?.card} 
                    showItems={index === showIndex ? true: false}
                    setShowIndex={()=>setShowIndex(index)}
                />
            )}
        </div>
    );
}

export default RestaurantMenu;