import React from "react";
import { Link } from "react-router-dom";
import SearchIcon from '../../svg/SearchIcon';
import EbbtideLogoThin from '../../svg/EbbtideLogoThin';
import MenuIcon from '../../svg/MenuIcon';
import "./header.scss";


// HEADER
function Header(){
	
	// Header View
  return(
    <header className="header">
      <div className="header__container">
        <div className="header__menu"><MenuIcon /></div>
        <Link className="header__logo" to="/" aria-label="Ebb Tide home"><EbbtideLogoThin /></Link>
        <Link className="header__search" to="/" aria-label="Search for another station"><SearchIcon /></Link>
      </div>
    </header>
  )
	
}

export default Header;