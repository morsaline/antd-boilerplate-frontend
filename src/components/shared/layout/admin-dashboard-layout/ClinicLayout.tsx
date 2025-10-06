"use client";

import AdminLayout from "@/components/shared/layout/Layout";

import Link from "next/link";
import { ReactNode } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { LuLayoutDashboard } from "react-icons/lu";
import { getItem, MenuItem } from "../Layout";
import { FaCalendarCheck, FaUserDoctor } from "react-icons/fa6";
import { RiHandCoinLine, RiUserSettingsLine } from "react-icons/ri";
import { SlUserFollowing } from "react-icons/sl";
import { MdOutlineReviews } from "react-icons/md";
import { TbBellCheck } from "react-icons/tb";
import { GrServices } from "react-icons/gr";
import { BsGear } from "react-icons/bs";



const navItems: MenuItem[] = [
  getItem(
    <Link href="/clinic-dashboard">Dashboard</Link>,
    "/clinic-dashboard",
    <LuLayoutDashboard className="!text-2xl" />
  ),
  getItem(
    <Link href="/clinic-dashboard/booking-list">Booking List</Link>,
    "/clinic-dashboard/booking-list",
    <FaCalendarAlt className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/booking-system-control">
      Booking System Control
    </Link>,
    "/clinic-dashboard/booking-system-control",
    <FaCalendarCheck className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/add-service">Add Service</Link>,
    "/clinic-dashboard/add-service",
    <RiHandCoinLine className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/add-doctor">Add Doctor</Link>,
    "/clinic-dashboard/add-doctor",
    <FaUserDoctor className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/follower-list">Follower List</Link>,
    "/clinic-dashboard/follower-list",
    <SlUserFollowing className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/review">Review</Link>,
    "/clinic-dashboard/review",
    <MdOutlineReviews className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/profile-management">Profile Management</Link>,
    "/clinic-dashboard/profile-management",
    <RiUserSettingsLine className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/calendar">Calendar</Link>,
    "/clinic-dashboard/calendar",
    <RiUserSettingsLine className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/user-list">User List</Link>,
    "/clinic-dashboard/user-list",
    <RiUserSettingsLine className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/subscribed-list">Subscribed List</Link>,
    "/clinic-dashboard/subscribed-list",
    <TbBellCheck className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/special-service">Special Service</Link>,
    "/clinic-dashboard/special-service",
    <GrServices className="!text-2xl " />
  ),
  getItem(
    <Link href="/clinic-dashboard/setting">Setting</Link>,
    "/clinic-dashboard/setting",
    <BsGear className="!text-2xl " />
  ),
];

const ClinicLayout = ({ children }: { children: ReactNode }) => {
  return <AdminLayout menu={navItems}>{children}</AdminLayout>;
};

export default ClinicLayout;
