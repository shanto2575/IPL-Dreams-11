import React from 'react'
import { Trash, User } from 'lucide-react'

const SelectedCard = ({ player, handlerDeleteSelectPlayer }) => {
    return (
        <div  >
            <div className='flex justify-between items-center border rounded-2xl my-5 p-5'>
                <div className='flex items-center gap-4'>
                    <img className='h-[80px] w-auto' src={player.img} alt={player.playerName} />
                    <div >
                        <h2 className='text-xl font-bold '>{player.playerName}</h2>
                        <p>{player.playerType}</p>
                    </div>
                </div>
                <div>
                    <button onClick={() => handlerDeleteSelectPlayer(player)} className='btn text-red-500'><Trash></Trash></button>
                </div>
            </div>
        </div>
    )
}

export default SelectedCard