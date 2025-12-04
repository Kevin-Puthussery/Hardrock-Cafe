export default function Navbar({ cartCount }) {
  return (
    <div className="flex justify-between px-6 py-3 shadow items-center bg-white sticky top-0">
      <h2 className="text-lg font-semibold">UNI Resto Cafe</h2>

      <div className="relative cursor-pointer">
        <span className="text-sm font-medium">My Orders</span>
        <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full absolute -top-3 -right-4">
          {cartCount}
        </span>
      </div>
    </div>
  );
}
