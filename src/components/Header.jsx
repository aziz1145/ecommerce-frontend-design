import logo from "../assets/logo.png";
import cartIcon from "../assets/cart.svg";
import userIcon from "../assets/user.svg";
import orderIcon from "../assets/order.svg";
import messageIcon from "../assets/messages.svg";

const Header = () => {
    return (
        <header className="w-full border-b bg-white">

            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

                {/* Logo */}
                <div>
                    <img src={logo} alt="Logo" className="h-10" />
                </div>

                {/* Search Section */}
                <div className="flex items-center flex-1 mx-6 border border-blue-500 rounded-md overflow-hidden max-w-xl">
                    {/* Search Input */}
                    <input
                        type="text"
                        placeholder="Search"
                        className="flex-1 px-4 py-2 outline-none"
                    />

                    {/* Category Dropdown */}
                    <select className="border-l px-2 py-2 outline-none bg-white text-sm">                        <option>All category</option>
                    </select>

                    {/* Search Button */}
                    <button className="bg-blue-600 text-white px-6 py-2">
                        Search
                    </button>

                </div>

                {/* Right Icons */}
                <div className="flex items-center space-x-8 text-gray-500">

                    {/* Orders */}
                    <div className="flex flex-col items-center cursor-pointer hover:text-blue-600">
                        <img src={orderIcon} alt="orders" className="w-6 h-6 opacity-60" />
                        <span className="text-xs mt-1">Orders</span>
                    </div>

                    {/* Messages */}
                    <div className="flex flex-col items-center cursor-pointer hover:text-blue-600">
                        <img src={messageIcon} alt="messages" className="w-6 h-6 opacity-60" />
                        <span className="text-xs mt-1">Messages</span>
                    </div>

                    {/* Cart */}
                    <div className="flex flex-col items-center cursor-pointer hover:text-blue-600">
                        <img src={cartIcon} alt="cart" className="w-6 h-6 opacity-60" />
                        <span className="text-xs mt-1">My Cart</span>
                    </div>

                    {/* Profile */}
                    <div className="flex flex-col items-center cursor-pointer hover:text-blue-600">
                        <img src={userIcon} alt="profile" className="w-6 h-6 opacity-60" />                        <span className="text-xs mt-1">Profile</span>
                    </div>

                </div>

            </div>

        </header>
    );
};

export default Header;