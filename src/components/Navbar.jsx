import './Navbar.css'
function Navbar(){
    return(
    <section id="Navbar">
        <div id="searchbar">
            <i class="fa-solid fa-magnifying-glass"></i>
        <input type="text" placeholder="Search For Products, Brands and More"/>
        </div>
        <div id="login">
            <a href="">Login</a>
        </div>
        <div id="more">
            <a href="">More</a>
        </div>
        <div id="Addcart">
            <a href="">cart</a>
        </div>
    </section>
    );
}
export default Navbar;