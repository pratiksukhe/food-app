import { useEffect, useState } from "react";

const User = ({ name }) => {
    const [count, setCount] = useState(0);
    const [count2] = useState(1);

    useEffect(()=> {
        //API calls
    }, []);
    console.log('function base child component');
    async function getUserInfo () {
        
    }
    return(
        <div className="user-card">
            <h2>name: {name}</h2>
            <h3>Location: Sinnar</h3>
            <h4>Contact: 9561198210</h4>
        </div>
    );
}

export default User;