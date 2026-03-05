const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-20 border-t">

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-4 gap-8">

        {/* Brand */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Brand</h2>
          <p className="text-sm text-gray-500">
            Best products from trusted suppliers worldwide.
          </p>
        </div>

        {/* About */}
        <div>
          <h3 className="font-semibold mb-3">About</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>About Us</li>
            <li>Find Store</li>
            <li>Categories</li>
            <li>Blogs</li>
          </ul>
        </div>

        {/* Partnership */}
        <div>
          <h3 className="font-semibold mb-3">Partnership</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>About Us</li>
            <li>Find Store</li>
            <li>Categories</li>
            <li>Blogs</li>
          </ul>
        </div>

        {/* Information */}
        <div>
          <h3 className="font-semibold mb-3">Information</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>Help Center</li>
            <li>Money Refund</li>
            <li>Shipping</li>
            <li>Contact us</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-gray-500 py-4 border-t">
        © 2026 Ecommerce UI.
      </div>

    </footer>
  );
};

export default Footer;