export default function Header()
{
    return(
    <div className="heading">
            <img className="image" src="https://i.pinimg.com/736x/68/6d/c5/686dc532a1d5ba6a70057b87815eb929.jpg"></img>
            <div className="options">
                <button className="butt">MEN</button>
                <button className="butt">WOMEN</button>
                <button className="butt">KIDS</button>
                <button className="butt">HOME</button>
                <button className="butt">BEAUTY</button>
                <button className="butt">GENZ</button>
                <button className="butt">STUDIO</button>
            </div>
            <input className="search" placeholder="Search for product,brands and more"/>
            <div className="otherOptions">
                <button className="butt">Profile</button>
                <button className="butt">WishList</button>
                <button className="butt">Bag</button>
            </div>
        </div>)
}