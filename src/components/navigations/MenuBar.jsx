import React from 'react';
import logoImage from '../../images/about-image.png';
import './MenuBar.css';

const MenuBar = () => {
  return (
    <nav className="header">
      <div className="nav-wrapper">
        <a className="logo" href="/">
          <img src={logoImage} alt="RoyalCity Logo" className="logo-image" />
          RoyalCity
        </a>
        <input className="menu-btn" type="checkbox" id="menu-btn" />
        <label className="menu-icon" htmlFor="menu-btn">
          <span className="navicon"></span>
        </label>

        <ul className="menu">
          <li>
            <a href="/About">About</a>
          </li>
          <li>
            <a href="/MarketPlace">MarketPlace</a>
          </li>
          <li>
            <a href="/FAQ">FAQ</a>
          </li>
          <li>
            <button className="button">Connect</button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default MenuBar;
