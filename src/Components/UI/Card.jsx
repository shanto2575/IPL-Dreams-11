import React, { useState } from 'react'
import { Flag, UserRound } from 'lucide-react';
import { toast } from 'react-toastify';

const Card = ({ playerData,setcoins,coins,setSelectedPlayer }) => {

    const [isSelected, setIsSelected] = useState([])

    const handleSelectPlayer = (player) => {

        if (isSelected.includes(player.playerName)) {
            toast.info('Player already selected');
            return;
        }

        if (coins < player.price) {
            toast.error("Not enough coins to purchase this player");
            return;
        }

        setcoins(prev => prev - player.price)

        setIsSelected(prev => [...prev, player.playerName])

        setSelectedPlayer(prev => [...prev, player])

        toast.success(`${player.playerName} is selected`)
        
    }

    return (
        <div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-15'>
                {
                    playerData.map((player,index) => {
                        const selected = isSelected.includes(player.playerName)
                        return (
                            <div key={index} className="card bg-base-100 flex flex-col shadow-xl border-y-4 container mx-auto my-7">
                                <figure>
                                    <img className='h-75' src={player.img} alt="player" />
                                </figure>

                                <div className="card-body">
                                    <div className='flex gap-3'>
                                        <UserRound />
                                        <h2 className="card-title">{player.playerName}</h2>
                                    </div>

                                    <div className='flex justify-between items-center'>
                                        <div className='flex gap-2'>
                                            <Flag />
                                            <p className='font-semibold'>{player.playCountry}</p>
                                        </div>
                                        <button className='btn'>{player.playerType}</button>
                                    </div>

                                    <div className="divider divider-accent"></div>

                                    <div className='flex justify-between'>
                                        <p className='font-semibold'>Rating</p>
                                        <p>({player.rating})</p>
                                    </div>

                                    <div className='flex justify-between my-4'>
                                        <p className='font-semibold'>{player.battingStyle}</p>
                                        <p>{player.bowlingStyle}</p>
                                    </div>

                                    <div className="card-actions flex justify-between items-center">
                                        <p className='font-semibold'>Price: ${player.price}</p>

                                        <button
                                            onClick={() => handleSelectPlayer(player)}
                                            className={`btn ${selected ? 'btn-primary' : 'btn-success'}`}
                                        >
                                            {selected ? 'Selected' : 'Choose Player'}
                                        </button>
                                    </div>

                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Card