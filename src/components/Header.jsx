import { useContext, useEffect, useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";


const Header = () => {
    const [btnName, setBtnName] = useState("Login");
    const onlineStatus = useOnlineStatus();

    const data = useContext(UserContext);
    const {loggedInUser}=data;
    // if no dependency array that means useEffect will be call on everytime component rendered
    // if dependency array is empty = [] =>useEffect is called on initial render(just once when the component render first time)
    // if dependency array is[btnName] => called everytime when btnName is updated
    useEffect(()=> {

    })

    // Subscribing to the store using selector
    const cartItems = useSelector((store)=> store.cart.items);

    return (
        <div className="flex justify-between bg-pink-100 shadow-lg sm:bg-yellow-200 lg:bg-green-50">
            <div className="log-container">
                <img className="w-50" src={LOGO_URL} alt="" />
            </div>
            <div className="flex items-center">
                <ul className="flex p-5 m-10">
                    <li className="px-4">Online Status: {onlineStatus? "✅ ": "🔴"}</li>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li className="px-4">
                        <Link to="/about">About Us</Link>
                    </li>
                    <li className="px-4">
                        <Link to="/contact">Contact Us</Link>
                    </li>
                     <li className="px-4">
                        <Link to="/grocery">Grocery</Link>
                    </li>
                    <li className="px-4 font-bold text-xl">
                      <Link to="/cart">Cart({cartItems.length})</Link>  
                    </li>
                    <button className="login" 
                        onClick={()=> {
                            btnName === 'Login' ? setBtnName('Logout'): setBtnName('Login');
                        }}
                    >
                        {btnName}
                    </button>
                    <li className="px-4">{loggedInUser}</li>
                </ul>
            </div>
        </div>
    );
};

export default Header;
