import './Navbar.css';
import { assets } from '../../assets/assets';
import { useState, useContext, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { StoreContext } from '../../context/Storecontext';

const Navbar = ({ setShowLogin }) => {
    const [menu, setMenu] = useState("home");
    const [showDropdown, setShowDropdown] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const { getTotalCartAmount, token, setToken, setSearchQuery } = useContext(StoreContext);
    const navigate = useNavigate();
    const location = useLocation();
    const dropdownRef = useRef(null);
    const searchRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setShowDropdown(false);
            }
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setShowSearch(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        setShowDropdown(false);
        navigate("/");
    };

    // Scroll to section — works from any route
    const scrollToSection = (id, menuName) => {
        setMenu(menuName);
        if (location.pathname !== "/") {
            navigate("/");
            setTimeout(() => {
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            }, 100);
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className='navbar'>
            <Link to={'/'}><img src={assets.logo} alt="Bitez" className="logo" /></Link>

            <ul className="navbar-menu">
                <li>
                    <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>home</Link>
                </li>
                <li>
                    <span onClick={() => scrollToSection("explore-menu", "menu")} className={menu === "menu" ? "active" : ""}>menu</span>
                </li>
                <li>
                    <span onClick={() => scrollToSection("app-download", "mobile app")} className={menu === "mobile app" ? "active" : ""}>mobile app</span>
                </li>
                <li>
                    <span onClick={() => scrollToSection("footer", "contact us")} className={menu === "contact us" ? "active" : ""}>contact us</span>
                </li>
            </ul>

            <div className="navbar-right">
                {/* Search */}
                <div className="navbar-search-wrap" ref={searchRef}>
                    <img
                        src={assets.search_icon}
                        alt="search"
                        className="search-icon-btn"
                        onClick={() => setShowSearch(prev => !prev)}
                    />
                    {showSearch && (
                        <div className="search-bar-popup">
                            <input
                                autoFocus
                                type="text"
                                placeholder="Search food..."
                                value={searchValue}
                                onChange={(e) => { setSearchValue(e.target.value); setSearchQuery(e.target.value); }}
                            />
                            {searchValue && (
                                <span
                                    className="search-clear-btn"
                                    onClick={() => { setSearchValue(""); setSearchQuery(""); }}
                                >
                                    &times;
                                </span>
                            )}
                        </div>
                    )}
                </div>

                {/* Cart */}
                <div className="navbar_search_icon">
                    <Link to='/cart'><img src={assets.basket_icon} alt="cart" /></Link>
                    <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
                </div>

                {/* Auth */}
                {token ? (
                    <div className="navbar-profile" ref={dropdownRef}>
                        <img
                            src={assets.profile_image}
                            alt="profile"
                            className="profile-icon"
                            onClick={() => setShowDropdown(prev => !prev)}
                        />
                        {showDropdown && (
                            <ul className="nav-profile-dropdown">
                                <li onClick={() => { navigate('/myorders'); setShowDropdown(false); }}>
                                    <img src={assets.order_icon} alt="" /> <p>My Orders</p>
                                </li>
                                <hr />
                                <li onClick={logout}>
                                    <img src={assets.parcel_icon} alt="" /> <p>Logout</p>
                                </li>
                            </ul>
                        )}
                    </div>
                ) : (
                    <button onClick={() => setShowLogin(true)}>sign in</button>
                )}
            </div>
        </div>
    );
};

export default Navbar;
