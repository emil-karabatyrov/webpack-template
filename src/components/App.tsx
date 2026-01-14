import React from 'react';
import styles from './App.module.scss';
import { Link, Outlet } from 'react-router-dom';
import png from '../assets/moon.png';
import Audio from '../assets/AirplayAudio.svg';
export const App = () => {
   function sum(a: number) {
      return a;
   }
   sum(12);
   return (
      <>
         <h1>Platform: {_PLATFORM_}</h1>
         <div>
            <img width={50} src={png} alt="" />
            <Audio width={100} height={100} color={'red'} />
            hello world <button className={styles.button}>dac</button>
            <h1 className={styles.h1}>logo</h1>
         </div>
         <Link to="/about">about</Link>
         <br />
         <Link to="/shop">shop</Link>
         <Outlet />
      </>
   );
};
