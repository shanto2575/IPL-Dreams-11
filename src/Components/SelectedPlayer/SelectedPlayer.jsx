import React from 'react'
import SelectedCard from '../UI/SelectedCard';



const SelectedPlayer = ({ selectedPlayer, setSelectedPlayer, setcoins, coins }) => {
    console.log(setSelectedPlayer)
    const handlerDeleteSelectPlayer = (Player) => {
        const filteredPlayer = selectedPlayer.filter((selectPlayer) => selectPlayer.playerName !== Player.playerName)
        setSelectedPlayer(filteredPlayer);
        setcoins(coins + Player.price)
    }
    return (
        <div>
            {selectedPlayer.length === 0 ?
                <div className='h-[400px] flex justify-center items-center flex-col text-2xl font-semibold text-gray-400 border rounded-2xl'>
                    <h2 className='font-bold text-black'>No Player Selected yet</h2>
                    <p>Go to Available Player Tab to Selected Player</p>
                </div>
                : selectedPlayer.map((player, index) => {
                    return (
                        <SelectedCard key={index} player={player} handlerDeleteSelectPlayer={handlerDeleteSelectPlayer}></SelectedCard>
                    )
                })
            }
        </div>
    )
}

export default SelectedPlayer
