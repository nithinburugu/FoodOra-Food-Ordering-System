import React from "react";

class UserClass extends React.Component{
    constructor(props){
        super(props);
        this.state = {

            userInfo : {
                login : "dummy",
                location : "sjfdks",
                avatar_url : "https://dimm.com"
            }
            // count : 0,
            // count2 : 1,
        };
        // console.log(this.props.name+"constructor");

    }

    async componentDidMount(){
        // console.log(this.props.name +"Component DId Mount is called");
        //Api Call

        const data = await fetch("https://api.github.com/users/nithinburugu");
        const json = await data.json();

        this.setState({
            userInfo: json,
        });
        console.log(json);

    }

    render(){
        // console.log(this.props.name +" render cqalled");
        const {login, location, avatar_url} = this.state.userInfo;
        // const {count, count2} = this.state;
        return (
        <div className="user-card">
            {/* <h2>Count : {count}</h2>
            <button onClick={() =>{
                this.setState({
                    count: this.state.count+1, 
                })
            }}
            >Count Increase</button> */}
            {/* <h2>Count2 : {count2}</h2> */}\
            <img src={avatar_url} />
            <h2>Name : {login}</h2>
            <h3>Location : {location}</h3>
            <h4>Contact : nithinburugu</h4>
        </div>
    );
    }
}

export default UserClass;