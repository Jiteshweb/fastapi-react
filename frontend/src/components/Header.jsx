import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../api/axios"


function Header() {
    const [open, setOpen] = useState(false)
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('access'))
    const navigate = useNavigate()
    useEffect(() => {
        setIsLoggedIn(!!localStorage.getItem('access'))
    }, []);
    const handleLogout = async () => {
        try {
            await api.post("auth/logout") // backend logout API

            localStorage.removeItem("access")
            setIsLoggedIn(false)
            toast.success("Logged out successfully")
            navigate("/login")
        } catch (err) {
            localStorage.removeItem("access")
            navigate("/login")
        }
    }
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
                <defs>
                    <symbol id="user" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M15.71 12.71a6 6 0 1 0-7.42 0a10 10 0 0 0-6.22 8.18a1 1 0 0 0 2 .22a8 8 0 0 1 15.9 0a1 1 0 0 0 1 .89h.11a1 1 0 0 0 .88-1.1a10 10 0 0 0-6.25-8.19ZM12 12a4 4 0 1 1 4-4a4 4 0 0 1-4 4Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="arrow-right" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M17.92 11.62a1 1 0 0 0-.21-.33l-5-5a1 1 0 0 0-1.42 1.42l3.3 3.29H7a1 1 0 0 0 0 2h7.59l-3.3 3.29a1 1 0 0 0 0 1.42a1 1 0 0 0 1.42 0l5-5a1 1 0 0 0 .21-.33a1 1 0 0 0 0-.76Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="category" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M19 5.5h-6.28l-.32-1a3 3 0 0 0-2.84-2H5a3 3 0 0 0-3 3v13a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-10a3 3 0 0 0-3-3Zm1 13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1h4.56a1 1 0 0 1 .95.68l.54 1.64a1 1 0 0 0 .95.68h7a1 1 0 0 1 1 1Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="calendar" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M19 4h-2V3a1 1 0 0 0-2 0v1H9V3a1 1 0 0 0-2 0v1H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm1 15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7h16Zm0-9H4V7a1 1 0 0 1 1-1h2v1a1 1 0 0 0 2 0V6h6v1a1 1 0 0 0 2 0V6h2a1 1 0 0 1 1 1Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="heart" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M20.16 4.61A6.27 6.27 0 0 0 12 4a6.27 6.27 0 0 0-8.16 9.48l7.45 7.45a1 1 0 0 0 1.42 0l7.45-7.45a6.27 6.27 0 0 0 0-8.87Zm-1.41 7.46L12 18.81l-6.75-6.74a4.28 4.28 0 0 1 3-7.3a4.25 4.25 0 0 1 3 1.25a1 1 0 0 0 1.42 0a4.27 4.27 0 0 1 6 6.05Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="plus" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M19 11h-6V5a1 1 0 0 0-2 0v6H5a1 1 0 0 0 0 2h6v6a1 1 0 0 0 2 0v-6h6a1 1 0 0 0 0-2Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="minus" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M19 11H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="cart" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M8.5 19a1.5 1.5 0 1 0 1.5 1.5A1.5 1.5 0 0 0 8.5 19ZM19 16H7a1 1 0 0 1 0-2h8.491a3.013 3.013 0 0 0 2.885-2.176l1.585-5.55A1 1 0 0 0 19 5H6.74a3.007 3.007 0 0 0-2.82-2H3a1 1 0 0 0 0 2h.921a1.005 1.005 0 0 1 .962.725l.155.545v.005l1.641 5.742A3 3 0 0 0 7 18h12a1 1 0 0 0 0-2Zm-1.326-9l-1.22 4.274a1.005 1.005 0 0 1-.963.726H8.754l-.255-.892L7.326 7ZM16.5 19a1.5 1.5 0 1 0 1.5 1.5a1.5 1.5 0 0 0-1.5-1.5Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="check" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M18.71 7.21a1 1 0 0 0-1.42 0l-7.45 7.46l-3.13-3.14A1 1 0 1 0 5.29 13l3.84 3.84a1 1 0 0 0 1.42 0l8.16-8.16a1 1 0 0 0 0-1.47Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="trash" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M10 18a1 1 0 0 0 1-1v-6a1 1 0 0 0-2 0v6a1 1 0 0 0 1 1ZM20 6h-4V5a3 3 0 0 0-3-3h-2a3 3 0 0 0-3 3v1H4a1 1 0 0 0 0 2h1v11a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8h1a1 1 0 0 0 0-2ZM10 5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1h-4Zm7 14a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8h10Zm-3-1a1 1 0 0 0 1-1v-6a1 1 0 0 0-2 0v6a1 1 0 0 0 1 1Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="star-outline" viewBox="0 0 15 15">
                        <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 9.804L5.337 11l.413-2.533L4 6.674l2.418-.37L7.5 4l1.082 2.304l2.418.37l-1.75 1.793L9.663 11L7.5 9.804Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="star-solid" viewBox="0 0 15 15">
                        <path fill="currentColor" d="M7.953 3.788a.5.5 0 0 0-.906 0L6.08 5.85l-2.154.33a.5.5 0 0 0-.283.843l1.574 1.613l-.373 2.284a.5.5 0 0 0 .736.518l1.92-1.063l1.921 1.063a.5.5 0 0 0 .736-.519l-.373-2.283l1.574-1.613a.5.5 0 0 0-.283-.844L8.921 5.85l-.968-2.062Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="search" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M21.71 20.29L18 16.61A9 9 0 1 0 16.61 18l3.68 3.68a1 1 0 0 0 1.42 0a1 1 0 0 0 0-1.39ZM11 18a7 7 0 1 1 7-7a7 7 0 0 1-7 7Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="user" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M15.71 12.71a6 6 0 1 0-7.42 0a10 10 0 0 0-6.22 8.18a1 1 0 0 0 2 .22a8 8 0 0 1 15.9 0a1 1 0 0 0 1 .89h.11a1 1 0 0 0 .88-1.1a10 10 0 0 0-6.25-8.19ZM12 12a4 4 0 1 1 4-4a4 4 0 0 1-4 4Z" />
                    </symbol>
                    <symbol xmlns="http://www.w3.org/2000/svg" id="close" viewBox="0 0 15 15">
                        <path fill="currentColor" d="M7.953 3.788a.5.5 0 0 0-.906 0L6.08 5.85l-2.154.33a.5.5 0 0 0-.283.843l1.574 1.613l-.373 2.284a.5.5 0 0 0 .736.518l1.92-1.063l1.921 1.063a.5.5 0 0 0 .736-.519l-.373-2.283l1.574-1.613a.5.5 0 0 0-.283-.844L8.921 5.85l-.968-2.062Z" />
                    </symbol>
                </defs>
            </svg>

            {/* <div className="preloader-wrapper">
                <div className="preloader">
                </div>
            </div> */}

            <div className="offcanvas offcanvas-end" data-bs-scroll="true" tabIndex="-1" id="offcanvasCart" aria-labelledby="My Cart">
                <div className="offcanvas-header justify-content-center">
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div className="offcanvas-body">
                    <div className="order-md-last">
                        <h4 className="d-flex justify-content-between align-items-center mb-3">
                            <span className="text-primary">Your cart</span>
                            <span className="badge bg-primary rounded-pill">3</span>
                        </h4>
                        <ul className="list-group mb-3">
                            <li className="list-group-item d-flex justify-content-between lh-sm">
                                <div>
                                    <h6 className="my-0">Growers cider</h6>
                                    <small className="text-body-secondary">Brief description</small>
                                </div>
                                <span className="text-body-secondary">$12</span>
                            </li>
                            <li className="list-group-item d-flex justify-content-between lh-sm">
                                <div>
                                    <h6 className="my-0">Fresh grapes</h6>
                                    <small className="text-body-secondary">Brief description</small>
                                </div>
                                <span className="text-body-secondary">$8</span>
                            </li>
                            <li className="list-group-item d-flex justify-content-between lh-sm">
                                <div>
                                    <h6 className="my-0">Heinz tomato ketchup</h6>
                                    <small className="text-body-secondary">Brief description</small>
                                </div>
                                <span className="text-body-secondary">$5</span>
                            </li>
                            <li className="list-group-item d-flex justify-content-between">
                                <span>Total (USD)</span>
                                <strong>$20</strong>
                            </li>
                        </ul>

                        <button className="w-100 btn btn-primary btn-lg" type="submit">Continue to checkout</button>
                    </div>
                </div>
            </div>

            <div className="offcanvas offcanvas-end" data-bs-scroll="true" tabIndex="-1" id="offcanvasSearch" aria-labelledby="Search">
                <div className="offcanvas-header justify-content-center">
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div className="offcanvas-body">
                    <div className="order-md-last">
                        <h4 className="d-flex justify-content-between align-items-center mb-3">
                            <span className="text-primary">Search</span>
                        </h4>
                        <form role="search" action="index.html" method="get" className="d-flex mt-3 gap-0">
                            <input className="form-control rounded-start rounded-0 bg-light" type="email" placeholder="What are you looking for?" aria-label="What are you looking for?" />
                            <button className="btn btn-dark rounded-end rounded-0" type="submit">Search</button>
                        </form>
                    </div>
                </div>
            </div>

            <header>
                <div className="container-fluid">
                    <div className="row py-3 border-bottom">

                        <div className="col-sm-4 col-lg-3 text-center text-sm-start">
                            <div className="main-logo">
                                <a href="index.html">
                                    <img src="images/logo.png" alt="logo" className="img-fluid" />
                                </a>
                            </div>
                        </div>

                        <div className="col-sm-6 offset-sm-2 offset-md-0 col-lg-5 d-none d-lg-block">
                            <div className="search-bar row bg-light p-2 my-2 rounded-4">
                                <div className="col-md-4 d-none d-md-block">
                                    <select className="form-select border-0 bg-transparent">
                                        <option>All Categories</option>
                                        <option>Groceries</option>
                                        <option>Drinks</option>
                                        <option>Chocolates</option>
                                    </select>
                                </div>
                                <div className="col-11 col-md-7">
                                    <form id="search-form" className="text-center" action="index.html" method="post">
                                        <input type="text" className="form-control border-0 bg-transparent" placeholder="Search for more than 20,000 products" />
                                    </form>
                                </div>
                                <div className="col-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M21.71 20.29L18 16.61A9 9 0 1 0 16.61 18l3.68 3.68a1 1 0 0 0 1.42 0a1 1 0 0 0 0-1.39ZM11 18a7 7 0 1 1 7-7a7 7 0 0 1-7 7Z" /></svg>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-8 col-lg-4 d-flex justify-content-end gap-5 align-items-center mt-4 mt-sm-0 justify-content-center justify-content-sm-end">
                            <div className="support-box text-end d-none d-xl-block">
                                <span className="fs-6 text-muted">For Support?</span>
                                <h5 className="mb-0">+980-34984089</h5>
                            </div>

                            <ul className="d-flex justify-content-end list-unstyled m-0">
                                <li style={{ position: "relative" }}>
                                    <a
                                        href="#"
                                        onClick={() => setOpen(!open)}
                                        className="rounded-circle bg-light p-2 mx-1"
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24">
                                            <use xlinkHref="#user"></use>
                                        </svg>
                                    </a>

                                    {open && (
                                        <ul
                                            style={{
                                                position: "absolute",
                                                top: "40px",
                                                right: 0,
                                                background: "#fff",
                                                listStyle: "none",
                                                padding: "10px",
                                                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                                                borderRadius: "8px"
                                            }}
                                        >
                                            {isLoggedIn ? (<li
                                                style={{ cursor: "pointer" }}
                                                onClick={handleLogout}
                                            >
                                                Logout
                                            </li>
                                            ) : (
                                                <li
                                                    style={{ cursor: "pointer" }}
                                                    onClick={() => window.location.href = "/login"}
                                                >
                                                    Login
                                                </li>
                                            )
                                            }
                                        </ul>
                                    )}
                                </li>
                                <li>
                                    <a href="#" className="rounded-circle bg-light p-2 mx-1">
                                        <svg width="24" height="24" viewBox="0 0 24 24"><use xlinkHref="#heart"></use></svg>
                                    </a>
                                </li>
                                <li className="d-lg-none">
                                    <a href="#" className="rounded-circle bg-light p-2 mx-1" data-bs-toggle="offcanvas" data-bs-target="#offcanvasCart" aria-controls="offcanvasCart">
                                        <svg width="24" height="24" viewBox="0 0 24 24"><use xlinkHref="#cart"></use></svg>
                                    </a>
                                </li>
                                <li className="d-lg-none">
                                    <a href="#" className="rounded-circle bg-light p-2 mx-1" data-bs-toggle="offcanvas" data-bs-target="#offcanvasSearch" aria-controls="offcanvasSearch">
                                        <svg width="24" height="24" viewBox="0 0 24 24"><use xlinkHref="#search"></use></svg>
                                    </a>
                                </li>
                            </ul>

                            <div className="cart text-end d-none d-lg-block dropdown">
                                <button className="border-0 bg-transparent d-flex flex-column gap-2 lh-1" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasCart" aria-controls="offcanvasCart">
                                    <span className="fs-6 text-muted dropdown-toggle">Your Cart</span>
                                    <span className="cart-total fs-5 fw-bold">$1290.00</span>
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="container-fluid">
                    <div className="row py-3">
                        <div className="d-flex  justify-content-center justify-content-sm-between align-items-center">
                            <nav className="main-menu d-flex navbar navbar-expand-lg" >

                                <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar"
                                    aria-controls="offcanvasNavbar">
                                    <span className="navbar-toggler-icon"></span>
                                </button>

                                <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">

                                    <div className="offcanvas-header justify-content-center">
                                        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                                    </div>

                                    <div className="offcanvas-body">

                                        <select className="filter-categories border-0 mb-0 me-5">
                                            <option>Shop by Departments</option>
                                            <option>Groceries</option>
                                            <option>Drinks</option>
                                            <option>Chocolates</option>
                                        </select>

                                        <ul className="navbar-nav justify-content-end menu-list list-unstyled d-flex gap-md-3 mb-0">
                                            <li className="nav-item active">
                                                <a href="#women" className="nav-link">Women</a>
                                            </li>
                                            <li className="nav-item dropdown">
                                                <a href="#men" className="nav-link">Men</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#kids" className="nav-link">Kids</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#accessories" className="nav-link">Accessories</a>
                                            </li>
                                            <li className="nav-item dropdown">
                                                <a className="nav-link dropdown-toggle" role="button" id="pages" data-bs-toggle="dropdown" aria-expanded="false">Pages</a>
                                                <ul className="dropdown-menu" aria-labelledby="pages">
                                                    <li><a href="index.html" className="dropdown-item">About Us </a></li>
                                                    <li><a href="index.html" className="dropdown-item">Shop </a></li>
                                                    <li><a href="index.html" className="dropdown-item">Single Product </a></li>
                                                    <li><a href="index.html" className="dropdown-item">Cart </a></li>
                                                    <li><a href="index.html" className="dropdown-item">Checkout </a></li>
                                                    <li><a href="index.html" className="dropdown-item">Blog </a></li>
                                                    <li><a href="index.html" className="dropdown-item">Single Post </a></li>
                                                    <li><a href="index.html" className="dropdown-item">Styles </a></li>
                                                    <li><a href="index.html" className="dropdown-item">Contact </a></li>
                                                    <li><a href="index.html" className="dropdown-item">Thank You </a></li>
                                                    <li><a href="index.html" className="dropdown-item">My Account </a></li>
                                                    <li><a href="index.html" className="dropdown-item">404 Error </a></li>
                                                </ul>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#brand" className="nav-link">Brand</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#sale" className="nav-link">Sale</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#blog" className="nav-link">Blog</a>
                                            </li>
                                        </ul>

                                    </div>

                                </div>

                            </nav>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}

export default Header;