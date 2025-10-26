import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { MENU_API_URL } from "../utils/constants";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import Shimmer from "./Shimmer";

const RestaurantMenu = () =>{

    // const [resInfo, setResInfo] = useState();
    const {resId} = useParams();

    //creating a custom hook for getting the resInfo
    const resInfo = useRestaurantMenu(resId);

    // useEffect(() => {
    //     fetchMenu();
    // },[]);

    // const fetchMenu = async () => {
    //     const data = await fetch(
    //         MENU_API_URL + resId
    //     );
    //     const json = await data.json();
    //     console.log(json);
    //     setResInfo(json.data);
    // };


    if(resInfo === null) return <Shimmer />

    //  const name = resInfo?.cards[2]?.card?.card?.info?.name;
    //  const cuisines = resInfo?.cards[2]?.card?.card?.info?.cuisines;
    //  const costForTwoMessage = resInfo?.cards[2]?.card?.card?.info?.costForTwoMessage;
    //  const itemCards = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card?.itemCards;
    //  console.log(resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card?.itemCards);

    const {
    name,
    cuisines,
    costForTwoMessage,
    totalRatingsString,
    avgRatingString,
    areaName,
    sla,
    feeDetails,
  } = resInfo?.cards[2]?.card?.card?.info;

    const categories =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (c) =>
        c.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );
    console.log("category below");
    console.log(categories);
    console.log("category above");

    return (
        <>
            <div className="menu">
                <h1>{name}</h1>
                <p>{cuisines} - {costForTwoMessage}</p>
                
                <h2>Menu</h2>
                <ul>
                    {/* {itemCards.map((item) => (
                        <li key={item.card.info.id}>{item.card.info.name}-{"Rs"}-{item.card.info.price/100 || item.card.info.defaultPrice/100}</li>
                    ))} */}
                    {itemCards && itemCards.length > 0 ? (
                        itemCards.map((item) => (
                        <li key={item.card.info.id}>{item.card.info.name}-{"Rs"}-{item.card.info.price/100 || item.card.info.defaultPrice/100}</li>
                        ))
                    ) : (
                        <li>No menu items found.</li>
                    )}
                    {/* <li>{itemCards[0].card.info.name}</li> */}
                    {/* <li>{itemCards[1].card.info.name}</li> */}
                    <li>Burgers</li>
                    <li>Diet Coke</li>
                </ul>

            </div>
        </>
    );
};

export default RestaurantMenu;