import React from 'react'
import { CDN_URL } from '../utils/constants';
import UserContext from '../utils/UserContext';
import { useContext } from 'react';

const RestaurantCard = (props) => {
    const {resData }= props;
    const { loggedInUser } = useContext(UserContext);
    console.log(loggedInUser);

    const restaurantName = resData.info.name;
    const rating = resData.info.avgRating;
    const cuisines = resData.info.cuisines;
    const deliveryTime = resData.info.sla.deliveryTime;
    const imageId = resData?.info?.cloudinaryImageId;
    const imageUrl = `${imageId}`;


    return (
        <div className="m-4 p-4 w-[220px] rounded-lg bg-gray-50 hover:bg-gray-100" >
            <img
                className="rounded-lg w-52 h-32"
                alt = "res-logo" 
                src= {CDN_URL + imageUrl}/>
            <h3 className='font-bold py-4 text-lg'>{restaurantName}</h3>
            <h4>{cuisines.join(", ")}</h4>
            <h4>{resData.info.costForTwo}</h4>
            <h4>{rating} stars</h4>
            <h4>{deliveryTime} minutes</h4>
            <h4>User : {loggedInUser}</h4>
        </div>
    );
};


//Higher order component

export const withPromotedLabel = (RestaurantCard) => {
    return (props)=>{
        return (
            <div>
                <label className='absolute bg-black text-white m-1 p-1 rounded-lg'>Promoted</label>
                <RestaurantCard {...props}/>
            </div>
        );
    }
}


export default RestaurantCard;