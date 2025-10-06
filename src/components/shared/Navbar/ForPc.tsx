"use client";

import logo from "@/assets/logo/logo.png";
import { Button } from "antd";
import Image from "next/image";
import Link from "next/link";
import { FaUserCircle } from "react-icons/fa";
import NavMenu from "./NavMenu";
import AppButton from "@/components/ui/MyButton/AppButton";
import { useEffect, useState } from "react";

const ForPc = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  // 👇 Detect scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-primary text-white" // background after scroll
          : "bg-transparent" // transparent at top
      }`}
    >
      <div className="container hidden lg:flex py-3 items-center justify-between">
        {/* Logo */}
        <Link href={"/"}>
          <div className="flex items-center gap-2 h-full -ml-4 w-48">
            <Image
              src={logo}
              alt="Dentistul.ro"
              width={400}
              height={400}
              className="rounded object-contain"
            />
          </div>
        </Link>

        {/* Menu */}
        <div
          className={`flex items-center gap-5 text-base transition-colors duration-300 ${
            isScrolled ? "text-gray-700" : "text-white"
          }`}
        >
          <NavMenu />
        </div>

        {/* Buttons */}
        <div className="space-x-5 space-y-5">
          <Link href={"/selling"}>
            <AppButton
              status="error"
              className={`rounded-lg ${
                isScrolled ? "text-white" : "text-white"
              }`}
            >
              Do you have clinic?
            </AppButton>
          </Link>
          <Link href={"/signin"}>
            <Button
              icon={<FaUserCircle />}
              className={`bg-transparent ${
                isScrolled ? "text-white" : "text-white"
              }`}
            >
              Signin
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForPc;
