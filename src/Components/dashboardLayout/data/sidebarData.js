import {TbLayoutGrid} from "react-icons/tb";
import { HiOutlineShoppingCart, HiOutlineCalendar,} from "react-icons/hi";
import {FiUser,FiCopy,FiChevronDown} from "react-icons/fi";
import {HiOutlineChatBubbleLeftEllipsis,HiOutlineDevicePhoneMobile,HiOutlineEnvelope,HiOutlinePower,} from "react-icons/hi2";

export const sidebarData = [
  {
    id:1,
    section: "MENU",
    items: [
      {
        title: "Dashboard",
        icon: TbLayoutGrid,
        children: [
          { title: "eCommerce" },
          { title: "Analytics" },
        ],
      },
      {
        title: "E-commerce",
        icon: HiOutlineShoppingCart,
        children: [
          { title: "Products" },
          { title: "Add Product" },
          { title: "Billing" },
          { title: "Invoices" },
          { title: "Single Invoice" },
          { title: "Create Invoice" },
          { title: "Transactions" },
          { title: "Single Transaction" },
        ],
      },
      {
        title: "Calendar",
        icon: HiOutlineCalendar,
      },
      {
        title: "User Profile",
        icon: FiUser,
      },
      {
        title: "Task",
        icon: FiCopy,
      },
    ],
  },

  {
    id:2,
    section: "SUPPORT",
    items: [
      {
        title: "Chat",
        icon: HiOutlineChatBubbleLeftEllipsis,
      },
      {
        title: "Support Ticket",
        icon: HiOutlineDevicePhoneMobile,
        badge: "NEW",
        children: [
          { title: "Ticket List" },
          { title: "Ticket Reply" },
        ],
      },
      {
        title: "E-mail",
        icon: HiOutlineEnvelope,
        children: [
          { title: "Inbox" },
          { title: "Details" },
        ],
      },
    ],
  },

  {
    id:3,
    section: "OTHERS",
    items: [
      {
        title: "Authentication",
        icon: HiOutlinePower,
        children: [
          { title: "Sign In" },
          { title: "Sign Up" },
          { title: "Reset Password" },
          { title: "Two Step Verification" },
        ],
      },
    ],
  },
];