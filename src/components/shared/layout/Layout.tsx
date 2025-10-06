/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { ReactNode, useState } from "react";

import { usePathname } from "next/navigation";

import logo from "@/assets/logo/logo.png";
import { MenuOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Avatar, Layout, Menu, theme } from "antd";
import Image from "next/image";
import Link from "next/link";

const { Header, Content, Sider } = Layout;

export type MenuItem = Required<MenuProps>["items"][number];

export function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[]
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

interface AdminLayoutProps {
  children: ReactNode;
  menu: MenuItem[];
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, menu }) => {
  const [open, setOpen] = useState<boolean>(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const pathname = usePathname();
  console.log(pathname);

  const [selectedKey, setSelectedKey] = useState("/dashboard");

  const handleClick = ({ key }: any) => {
    setSelectedKey(key);
  };

  return (
    <Layout style={{ height: "100vh" }}>
      <Sider
        width={220}
        className={`!bg-white !overflow-y-auto !fixed lg:!static h-full z-50 font-inter ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
        theme="dark"
        collapsed={false}
      >
        <Link
          href={"/"}
          className="flex bg-primary h-20 justify-center items-center py-3 border-b border-[#ffffff1a] font-inter"
        >
          <Image className="w-[130px]" src={logo} alt="logo" />
        </Link>

        <div className="mt-3">
          <Menu
            mode="inline"
            selectedKeys={[selectedKey]}
            onClick={handleClick}
            items={menu}
            style={{
              backgroundColor: "#FFFFFF",
              fontWeight: "500",
              fontFamily: "Inter",
            }}
            inlineIndent={16}
            rootClassName="custom-sidebar"
          />
        </div>
      </Sider>

      <Layout>
        <Header
          style={{
            padding: 0,
            background: colorBgContainer,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingRight: "24px",
            paddingLeft: "24px",
          }}
        >
          <div className="flex justify-between items-center w-full">
            <div>
              <h2 className="text-xl hidden lg:block sm:text-2xl lg:!text-[30px] font-semibold w-full font-roboto">
                Welcome back!
              </h2>
            </div>

            {/* avatar + profile */}
            <div className="flex items-center gap-3 p-4">
              <Avatar>
                {/* <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback> */}
              </Avatar>

              <div className="grid grid-rows-2 leading-tight font-inter">
                <span className="font-semibold text-gray-900 font-roboto">
                  John Doe
                </span>
                <span className="text-sm text-gray-500 font-roboto">Admin</span>
                {/* <span className="text-sm text-gray-500 font-roboto">{user?.status}</span> */}
              </div>
            </div>
          </div>

          <MenuOutlined
            onClick={() => setOpen(!open)}
            className="lg:!hidden text-2xl"
          />
        </Header>
        <Content
          className="!overflow-y-auto !overflow-x-hidden"
          onClick={() => setOpen(false)}
          style={{ height: "100%" }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
