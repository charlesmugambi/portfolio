import React, { useState , useEffect} from 'react'
import { Link } from "react-router-dom";
import LogoTitle from '../../assets/images/logo-s.png'
import './index.scss'
import { faKaaba } from "@fortawesome/free-solid-svg-icons";
import AnimatedLetters from "../AnimatedLetters";

const Home=() =>{
    const [letterClass, setLetterClass] = useState('text-animate');
    const nameArray = ['l', 'o', 'b', 'o', 'd', 'a', 'n'];
    const jobArray = ['w', 'e', 'b', ' ', 'd', 'e', 'v', 'e', 'l', 'o', 'p', 'e', 'r'];

    useEffect(() => {
        const timer = setTimeout(() => {
            setLetterClass('text-animate-hover');
        }, 4000);
        return () => clearTimeout(timer);
    }, []);

    return(
        <div className="container home-page">
            <div className=" text-zone">
                <h1>Hi, <br /> I'm
                <img src={LogoTitle} alt="developer" />
                <AnimatedLetters letterClass={letterClass}
                strArray={nameArray}
                idx={15}/>
                <br/>
                web developer
                </h1>
                <h2> Frontend DEveloper / JavaScript Expert / YouTuber</h2>
                <Link to="/contact" className='flat-button '>CONTACT ME</Link>
            </div>
        </div>
    );
}


export default Home