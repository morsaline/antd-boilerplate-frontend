"use client";
import logo from "@/assets/logo/logo.png";
import { Drawer, Space } from "antd";
import Image from "next/image";
import { useState } from "react";
import { IoClose, IoMenu } from "react-icons/io5";

import Link from "next/link";
const ForMobile = () => {
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <div className="flex justify-between  items-center px-5 py-3 lg:hidden">
      <Link href={"/"} className="">
        <div className="flex items-center gap-2 h-16 w-40">
          <Image
            src={logo}
            alt="Booksy.buzz"
            width={200}
            height={200}
            className="rounded object-contain"
          />
        </div>
      </Link>
      <div>
        {/* menu button */}
        <button onClick={showDrawer} className=" ">
          <IoMenu size={25} className="text-white" />
        </button>
        {/* drawer */}
        <Drawer
          title="Menu"
          placement="left"
          width="85%"
          open={open}
          onClose={onClose}
          closeIcon={false}
          extra={
            <Space>
              <button onClick={onClose}>
                <IoClose className="hover:text-red-500 " size={25} />
              </button>
            </Space>
          }
        >
          <div className=" h-full flex flex-col justify-between  items-start"></div>
        </Drawer>
      </div>
    </div>
  );
};

export default ForMobile;
