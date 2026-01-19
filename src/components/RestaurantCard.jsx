import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
    
    const {restaurantList} = props;
    const { cloudinaryImageId, name, avgRating, cuisines, costForTwo, sla } = restaurantList?.info;

    return (
        <div className="m-4 p-4 w-60 rounded-lg bg-gray-100 hover:bg-gray-300" >
            {/* <img className="restaurant-logo" src={CDN_URL+cloudinaryImageId} alt="restaurant logo" /> */}
            <img className="rounded-lg" src="src/assets/burger.png" alt="" />
            <h3 className="font-bold py-5 text-lg">{name}</h3>
            <h4>{cuisines.join(", ")}</h4>
            <h4>{avgRating}</h4>
            <h4>{costForTwo}</h4>
            <h4>{sla.deliveryTime} minutes</h4>
        </div>
    );
} 

// Higher Order Component
// input - RestaurantCard ==> RestaurantCardPromoted

export const withPromotedLabel = (RestaurantCard) => {
    return (props)=> {
        return (
          <div>
            <label className="absolute bg-black text-white m-2 p-2 rounded-lg">Promoted</label>
            <RestaurantCard {...props}/>
          </div>  
        )
    }
}

export default RestaurantCard;