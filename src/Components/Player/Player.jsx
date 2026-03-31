import React, { use, useState } from 'react'
import AvailablePlayer from '../AvailablePlayers/AvailablePlayer'
import SelectedPlayer from '../SelectedPlayer/SelectedPlayer'



const Player = ({ PlayerPromise, setcoins, coins }) => {
    const playerData = use(PlayerPromise)

    const [selectType, setselectType] = useState('Available')

    const [selectedPlayer, setSelectedPlayer] = useState([])
    return (
        <div className='container mx-auto my-5'>

            <div className='flex justify-between items-center my-10'>
                {selectType === 'Available' ? <h2 className='text-3xl font-bold'>Available Player</h2> : <h2 className='text-3xl font-bold'>Selected Player({selectedPlayer.length}/{playerData.length})</h2>}
                <div >
                    <button
                        onClick={() => setselectType('Available')}
                        className={`btn ${selectType === 'Available' ? ' bg-amber-300' : ''} rounded-2xl rounded-r-none`}>Available</button>
                    <button
                        onClick={() => setselectType('Selected')}
                        className={`btn ${selectType === 'Selected' ? ' bg-amber-300' : ''} rounded-2xl rounded-l-none`}>Selected({selectedPlayer.length})</button>
                </div>
            </div>

            {selectType === 'Available' ?
            <AvailablePlayer playerData={playerData} setcoins={setcoins} coins={coins} setSelectedPlayer={setSelectedPlayer} SelectedPlayer={selectedPlayer}></AvailablePlayer> :
            <SelectedPlayer selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer} setcoins={setcoins} coins={coins}></SelectedPlayer>}
        </div>
    )
}

export default Player
