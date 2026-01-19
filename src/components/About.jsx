import User from "./User";
import UserClass from "./UserClass";
import React from "react";

class About extends React.Component {
    // 1
    constructor (props) {
        super(props);
        console.log('Parent Constructor from about component');    
    }
    // 6
    componentDidMount() {
        console.log('Parent component did mount'); 
    }
    // 2
    render () {
        console.log('Parent Rendering from about component');
        return (
            <div>
                <h1>About</h1>
                <h2>This is Namaste React Web Series..!!</h2>
                <User name={"Pratik"}/>
                <UserClass name={"Pratik Sukhe from class component"} location={"Sinnar from class component"}/>
                {/* <UserClass name={"elon musk from class component"} location={"USA  from class component"}/> */}
            </div>
        )
    }
}




// const About = () => {
//     return (
//         <div>
//             <h1>About</h1>
//             <h2>This is Namaste React Web Series..!!</h2>
//             {/* <User name={"Pratik"}/> */}
//             <UserClass name={"Pratik Sukhe from class component"} location={"Sinnar from class component"}/>
//         </div>
//     )
// }

export default About;



/**
 * @output
 * Parent Constructor from about component
 * Parent Rendering from about component
 * Pratik Sukhe from class componentChild constructor from UserClass component
 * child render from userClass child component
 * elon musk from class componentChild constructor from UserClass component
 * child render from userClass child component
 * Pratik Sukhe from class componentChild component did mount
 * elon musk from class componentChild component did mount
 * Parent component did mount
 */