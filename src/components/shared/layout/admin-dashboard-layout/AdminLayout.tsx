"use client";

import AdminLayout from "@/components/shared/layout/Layout";

import Link from "next/link";
import { ReactNode } from "react";
import { LuLayoutDashboard } from "react-icons/lu";
import { getItem, MenuItem } from "../Layout";
import { PiUsersThree } from "react-icons/pi";
import { FaUserLock } from "react-icons/fa6";
import { MdOutlineSubscriptions } from "react-icons/md";
import { TbUserDollar } from "react-icons/tb";
import { RiSecurePaymentLine } from "react-icons/ri";
import { ImBlogger2 } from "react-icons/im";
import { Gem, Hospital, Quote, Settings } from "lucide-react";

const navItems: MenuItem[] = [
  getItem(
    <Link href="/dashboard">Dashboard</Link>,
    "/dashboard",
    <LuLayoutDashboard className="!text-2xl"/>
  ),
  getItem(
    <Link href="/dashboard/all_clinic">All Clinic</Link>,
    "/dashboard/all_clinic",
    <Hospital className="!text-2xl"/>
  ),
  getItem(
    <Link href="/dashboard/all_users">All Users </Link>,
    "/dashboard/all_users",
    <PiUsersThree className="!text-2xl" />
  ),
  getItem(
    <Link href="/dashboard/blocked_users">Blocked User</Link>,
    "/dashboard/blocked_users",
    <FaUserLock className="!text-2xl" />
  ),
  getItem(
    <Link href="/dashboard/subscriptions">Subscriptions</Link>,
    "/dashboard/subscriptions",
    <MdOutlineSubscriptions className="!text-2xl" />
  ),
  getItem(
    <Link href="/dashboard/subscribe_user">Subscribe User</Link>,
    "/dashboard/subscribe_user",
    <TbUserDollar  className="!text-2xl"/>
  ),
  getItem(
    <Link href="/dashboard/payment_history">Payment History</Link>,
    "/dashboard/payment_history",
    <RiSecurePaymentLine className="!text-2xl" />
  ),
  getItem(
    <Link href="/dashboard/blog">Blog</Link>,
    "/dashboard/blog",
    <ImBlogger2 className="!text-2xl"/>
  ),
  getItem(
    <Link href="/dashboard/user_quotes">User Quotes</Link>,
    "/dashboard/user_quotes",
    <Quote className="!text-2xl" />
  ),
  getItem(
    <Link href="/dashboard/create_promo">Create Promo</Link>,
    "/dashboard/create_promo",
    <Gem className="!text-2xl" />
  ),
  getItem(
    <Link href="/dashboard/setting">Setting</Link>,
    "/dashboard/setting",
    <Settings className="!text-2xl" />
  ),
];

const SuperAdminLayout = ({ children }: { children: ReactNode }) => {
  return <AdminLayout menu={navItems}>{children}</AdminLayout>;
};

export default SuperAdminLayout;
