import React, { useState } from 'react'
import User from './User';
import UserClass from './UserClass'
import UserContext from '../utils/UserContext';

const About = () => {
  
  return (
    <div>
        <h1> About</h1>
        <h2>This is Namaste React Web Series</h2>
        <div>
          LoggedIn User
          <UserContext.Consumer>
            {({loggedInUser}) }
          </UserContext.Consumer>
        </div>
        {/* <User name = "Nithin(functional)"/> */}
        <UserClass name = "First" location = "Hyderabad clss"/>
        {/* <UserClass name = "Second" location = "Hyderabad clss"/>
        <UserClass name = "third" location = "Hyderabad clss"/> */}
    </div>
  )
}

export default About;