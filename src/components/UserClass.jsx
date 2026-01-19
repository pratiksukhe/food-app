import React from "react";

class UserClass extends React.Component {
    // 3
    constructor(props) {
        super(props);
        this.state={
            userInfo: {
                name: "Dummy",
                location: "Default location"
            }
        }
        console.log(this.props.name + 'Child constructor from UserClass component');
        
    }
    // 5
    async componentDidMount() {
        console.log(this.props.name + 'Child component did mount');
        // API calls
        const data = await fetch('https://api.github.com/users/pratiksukhe');
        const json = await data.json();
        this.setState ({
            userInfo: json
        })

    }
    // 6
    componentDidUpdate() {
        console.log('Component did update called..');
        
    }

    componentWillUnmount () {
        console.log('Component unmounted...!!');
        
    }
    // 4

    render() {
        const {name ,following, location, avatar_url} = this.state.userInfo;
        console.log('child render from userClass child component');
        return (
            <div className="user-card">
            <h2>Name: {name}</h2>
            <h3>Location: {location}</h3>
            <h3>Following: {following}</h3>
            <h4>Contact: 9561198210</h4>
            <img src={avatar_url} alt="" />
        </div>
        );
    }
}

export default UserClass;