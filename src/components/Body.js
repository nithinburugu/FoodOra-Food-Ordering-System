import React, { useEffect, useState, useContext } from 'react';
import RestaurantCard from './RestaurantCard';
import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnlineStatus';
import { withPromotedLabel } from './RestaurantCard';
import UserContext from '../utils/UserContext';

import resList from '../utils/mockData';

const Body = () =>{

    let filterList = resList.filter((res) => res.info.avgRating > 4.2);
    console.log(filterList);
    const [listOfRestuarant, setListOfRestaurant] = useState(filterList);
    const [filteredList, setFilteredList] = useState(resList);
    const [searchText, setSearchText] = useState("");

    const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

    console.log(listOfRestuarant);
    const  { loggedInUser, setUserName } = useContext(UserContext);

    useEffect(()=>{
        fetchdata();
    },[]);


    // const fetchdata = async () => {
        // const data = await fetch(
        //     "https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.0760&lng=72.8777&page_type=DESKTOP_WEB_LISTING"
        // );
        // const json = await data.json();
        // console.log(json.data.cards);
        // setListOfRestaurant(resList);

    // };

    const fetchdata = async () => {
    const data = await fetch(
        "https://corsproxy.io/?" +
        encodeURIComponent(
        //   "https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.0759837&lng=72.8776559&page_type=DESKTOP_WEB_LISTING"
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.0759837&lng=72.8776559&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        )
    //   "https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.0759837&lng=72.8776559&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    const json = await data.json();
    console.log(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    setListOfRestaurant(
      // optional chaining:-
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    setFilteredList(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  };


    const onlineStatus = useOnlineStatus();
    if(onlineStatus === false) return <h1>Looks Like you are Offline!! Please check your Internet Connection</h1>;


    console.log("Body rendered");

    
    return  (
        <div className="body">
            <div className="flex">
                <div className='search m-4 p-4 fle'>
                    <input type = "text" className='border border-solid border-black' value={searchText} onChange={(e)=>{setSearchText(e.target.value);}}/>
                    <button className='px-4 py-2  bg-green-100 m-4 rounded-lg' onClick={()=>{
                        const filteredRes = listOfRestuarant.filter((res) => (res.info.name.toLowerCase().includes(searchText.toLowerCase())))
                        
                        setFilteredList(filteredRes);
                    }}>Search</button>
                </div>
                <div className='p-4 m-4 flex items-center'>
                    <button className='px-4 py-2 bg-gray-50 rounded-lg' 
                onClick={() => {
                    const filterList = listOfRestuarant.filter((res) => res.info.avgRating > 4.2)
                    setListOfRestaurant(filterList)
                    }}>Top Rated Restaurants</button>
                </div>
                <div className='p-4 m-4 flex items-center'>
                    UserName : 
                    <input className='border border-black p-2' onChange={(e) => {setUserName(e.target.value)}} />
                </div>
                
            </div>
            <div className="flex flex-wrap ">
                {filteredList.map((restaurent) => (
                    <Link
                    key = {restaurent.info.id}
                    to = {"/restaurants/" + restaurent.info.id}>
                    {restaurent.info.promoted ? (<RestaurantCardPromoted  resData = {restaurent}/> ):
                    <RestaurantCard resData = {restaurent}/>}
                    </Link>
                ))}                
            </div>
        </div>
    );
}

export default Body;