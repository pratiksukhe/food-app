import { useDispatch } from "react-redux";
import { CDN_URL } from "../utils/constants";
import { addItem } from "../utils/cartSlice";

const ItemList = ({items}) => {
    
    const dispatch = useDispatch();
    const handleAddItem = (item) => {
        //Dispatch an action
        dispatch(addItem(item))
    }
    
    return <div>
        {items?.map((item, index) =>
            <div className="p-2 m-2 border-gray-200 border-b-2 text-left flex justify-between" key={item?.card?.info?.id}>
                <div className="w-9/12 p-4">
                    <div className="py-2">
                        <span>{item?.card?.info?.name}</span>
                        <span> - ₹ {item?.card?.info?.price/100}</span>
                    </div>
                    <p className="text-xs">{item?.card?.info?.description}</p>
                </div>
                 <div className="w-3/12 p-4">
                   <div className="absolute">
                     <button 
                        className="p-2 mx-5 rounded-lg bg-black text-white shadow-lg"
                        onClick={()=> handleAddItem(item)}
                    >
                            Add +
                    </button>
                   </div>
                   <img src="src/assets/burger.png" alt="Image not found" className="w-full " />
                </div>
            </div>
        )}
    </div>
}

export default ItemList;
