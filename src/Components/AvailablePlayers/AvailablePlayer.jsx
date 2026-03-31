import React from 'react'
import Card from '../UI/Card';


const AvailablePlayer = ({ playerData,setcoins,coins,selectedPlayer, setSelectedPlayer}) => {
    // console.log(playerData)
    return (
        <div>
            <Card playerData={playerData} setcoins={setcoins} coins={coins} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer}></Card>
        </div>
    )
}

export default AvailablePlayer
