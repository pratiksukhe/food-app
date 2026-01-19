import RestaurantCard, { withPromotedLabel } from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";




const Body = () => {
    //Local State variable- Super powerful variable
    const [ listOfRestaurants, setListOfRestaurants ] = useState([]);
    const [filteredRestaurant, setFilteredRestaurant] = useState([]);
    const [searchRestaurant, setSearchRestaurant ] = useState([]);

    const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

    useEffect(()=> {
        fetchData();
    },[]);

    const fetchData = async () => {
        const data = await fetch("https://namastedev.com/api/v1/listRestaurants");
        const json = await data.json();
        console.log(json);
        // Optional Chaining
        // Optional Chaining
        setListOfRestaurants(json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredRestaurant(json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    }

    const onlineStatus= useOnlineStatus();
    if (onlineStatus === false) {
        return <h1>looks like your offline. PLease check your internet connection</h1>
    }
    return listOfRestaurants.length === 0 ? <Shimmer/> : (
        <div className="body">
            <div className="filter flex">
                <div className="search m-4 p-4">
                    <input type="text" className="border  border-solid border-black" 
                        value={searchRestaurant} 
                        onChange={(value)=> {
                            setSearchRestaurant(value.target.value)
                        }}
                    />
                    <button className="px-4 py-0.5 bg-green-100 m-4 rounded-b-lg"
                        onClick={()=>{
                            //filter the restaurant card and update the UI
                            console.log('insied button', searchRestaurant);
                            
                            const filterRestaurant= listOfRestaurants.filter((res)=> 
                                res.info.name.toLowerCase().includes(searchRestaurant.toLowerCase())
                            );
                            setFilteredRestaurant(filterRestaurant);
                        }}
                    >
                        Search
                    </button>
                </div>
                <div className="m-4 p-4">
                    <button 
                        className="px-4 py-0.5 bg-gray-100 m-4 rounded-b-lg"
                        onClick={()=>{
                            const filteredList= listOfRestaurants.filter((res)=> res.info.avgRating > 4.5);
                            setFilteredRestaurant(filteredList);
                        }}
                    >
                        Top Rated Restaurant
                    </button>
                </div>
            </div>
            <div className="flex flex-wrap">
                {filteredRestaurant.map((restaurant)=> 
                    <Link key={restaurant.info.id}  to={`/restaurants/${restaurant.info.id}`}>
                        {
                        /** if the restaurant is promoted then add a promoted label to it */
                            restaurant.info.promoted ? 
                            <RestaurantCardPromoted restaurantList={restaurant}/> 
                            : <RestaurantCard  restaurantList={restaurant}/>
                        }
                       
                    </Link>
                )}
            </div>
        </div>
    );
}

export default Body;