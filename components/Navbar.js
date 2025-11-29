import Link from "next/link";
import React from "react";
import Menu from "./Menu";
import CartIcon from "./CartIcon";
import Image from "next/image";

const Navbar = () => {
  const user = false;
  return (
    <div className="h-12 text-red-400 p-4 flex items-center justify-between border-b-2 border-b-red-400 md:h-24">
      <div className="hidden md:flex gap-4">
        <Link href="/">Homepage</Link>
        <Link href="/menu">Menu</Link>
        <Link href="/">Contact</Link>
      </div>
      
      <div className="text-xl md:font-bold">
        <Link href="/">MASSIMO</Link>
      </div>

      <div className="md:hidden">
        <Menu />
      </div>
      <div className="hidden md:flex gap-4 items-center">
        <div className="flex items-center gap-4 cursor-pointer bg-orange-300 p-1 rounded-md">
          <Image src="/phone.png" alt="" width={20} height={20} />
          <span>1234</span>
        </div>
        {!user ?(
        <Link href="/login">Login</Link>
        ) : (
        <Link href="/menu">Orders</Link>
        )}
        <CartIcon />
      </div>
    </div>
  );
};

export default Navbar;
