import { TbLayoutGrid } from "react-icons/tb";
import { HiOutlineShoppingCart, HiOutlineCalendar } from "react-icons/hi";
import { FiUser, FiCopy } from "react-icons/fi";
import {
  HiOutlineChatBubbleLeftEllipsis,
  HiOutlineDevicePhoneMobile,
  HiOutlineEnvelope,
  HiOutlinePower,
} from "react-icons/hi2";

export const sidebarData = [
  {
    id: 1,
    section: "MENU",
    items: [
      {
        title: "Dashboard",
        icon: TbLayoutGrid,
        children: [
          { title: "eCommerce", path: "/dashboard/dashboardCard" },
          { title: "Analytics", path: "/dashboard/analyticsCard" },
        ],
      },
      {
        title: "E-commerce",
        icon: HiOutlineShoppingCart,
        children: [
          { title: "Products", path: "/dashboard/products" },
          { title: "Add Product", path: "/dashboard/addProduct" },
          { title: "Billing", path: "/dashboard/billing" },
          { title: "Invoices", path: "/dashboard/invoices" },
          { title: "Single Invoice", path: "/dashboard/singleInvoices" },
          { title: "Create Invoice", path: "/dashboard/createInvoices" },
          { title: "Transactions", path: "/dashboard/transactions" },
          {
            title: "Single Transaction",
            path: "/dashboard/singleTransactions",
          },
        ],
      },
      {
        title: "Calendar",
        icon: HiOutlineCalendar,
        path: "/dashboard/calendar",
      },
      {
        title: "User Profile",
        icon: FiUser,
        path: "/dashboard/user-profile", // route abhi bana nahi hai
      },
      {
        title: "Task",
        icon: FiCopy,
        path: "/dashboard/task", // route abhi bana nahi hai
      },
    ],
  },

  {
    id: 2,
    section: "SUPPORT",
    items: [
      {
        title: "Chat",
        icon: HiOutlineChatBubbleLeftEllipsis,
        path: "/dashboard/chat",
      },
      {
        title: "Support Ticket",
        icon: HiOutlineDevicePhoneMobile,
        badge: "NEW",
        children: [
          { title: "Ticket List", path: "/dashboard/ticket-list" },
          { title: "Ticket Reply", path: "/dashboard/ticket-reply" },
        ],
      },
      {
        title: "E-mail",
        icon: HiOutlineEnvelope,
        children: [
          { title: "Inbox", path: "/dashboard/inbox" },
          { title: "Details", path: "/dashboard/email-details" },
        ],
      },
    ],
  },

  {
    id: 3,
    section: "OTHERS",
    items: [
      {
        title: "Authentication",
        icon: HiOutlinePower,
        children: [
          { title: "Sign In", path: "/signin" },
          { title: "Sign Up", path: "/signup" },
          { title: "Reset Password", path: "/reset-password" },
          { title: "Two Step Verification", path: "/two-step-verification" },
        ],
      },
    ],
  },
];