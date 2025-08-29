"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const routes = [
  {
    href: "/",
    title: "Home",
  },
  {
    href: "/about",
    title: "About",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-center">
      <ul className="flex gap-8 mb-5">
        {routes.map(({ href, title }) => (
          <li key={href}>
            <Link
              href={href}
              className={`font-semibold ${
                pathname === href ? "text-red-700" : "text-blue-700"
              }`}
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
