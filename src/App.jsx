import React, { Suspense, useState } from 'react';
import './App.css'
import Navbar from './Components/Navbar/Navbar';
import Player from './Components/Player/Player';
import { ToastContainer } from 'react-toastify';

const fetchPlayer=async()=>{
  const res=await fetch('/data.json');
  return res.json()
}

const App = () => {
  const PlayerPromise=fetchPlayer()
  const [coins, setcoins] = useState(50000)
  return (
    <div >
      <Navbar coins={coins}></Navbar>
      <Suspense>
        <Player PlayerPromise={PlayerPromise} setcoins={setcoins} coins={coins}></Player>
      </Suspense>


      <ToastContainer />
    </div>
  );
};

export default App;