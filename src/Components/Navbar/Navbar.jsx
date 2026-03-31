import React from 'react';
import dollerImg from '../../assets/Currency.png'

const Navbar = ({coins}) => {
    console.log(coins)
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm container mx-auto">
                <div className="flex-1">
                    <a className="btn btn-ghost text-xl font-bold">IPL-Dream-11</a>
                </div>
                <div className="flex-none">
                    <button className="font-semibold flex justify-between items-center gap-3">
                        {coins} Coins
                        <img src={dollerImg} alt="DollerImg" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;