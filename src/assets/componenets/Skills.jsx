import React from 'react'
import { FaReact } from "react-icons/fa";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaJs } from "react-icons/fa";
import { SiVite } from "react-icons/si";
import Percent from './Percent';


export default function Skills() {
  return (
    <>
    <div className="skills container">
   <div className="skills__box">
    <div className="skills__box_item">
        <h1 className="skills__box_item_title">html+css
        <FaHtml5 className="icon" />
        <FaCss3Alt className="icon1" />
        </h1>
        <Percent  percent={90} />

    </div>
    <div className="skills__box_item">
        <h1 className="skills__box_item_title">javascript
        <FaJs className="icon2" />
        </h1>
        <Percent  percent={60} />
    </div>
    <div className="skills__box_item">
        <h1 className="skills__box_item_title">react
        <FaReact className="icon3" />
        </h1>
        <Percent  percent={60} />
    </div>
    <div className="skills__box_item">
        <h1 className="skills__box_item_title">vite
        <SiVite className="icon4" />
        </h1>
        <Percent  percent={70} />
    </div>

   </div>
    </div>
    
    
    </>
  )
}
