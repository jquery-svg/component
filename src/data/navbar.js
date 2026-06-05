import { FiSearch, FiUser, FiHeart, FiShoppingCart } from "react-icons/fi";

import { BiBarChart } from "react-icons/bi";
import { IoCallOutline } from "react-icons/io5";

import logo from "../assets/logo/logo.jpeg";

export const navbar = {
  logo: {
    image: logo,
    alt: "logo",
    link: "/",
  },

  search: {
    placeholder: "Search for iPhone 14",

    tags: [
      {
        id: 1,
        title: "Bluetooth",
        link: "/category/bluetooth",
      },

      {
        id: 2,
        title: "Earphones",
        link: "/category/earphones",
      },

      {
        id: 3,
        title: "Laptop",
        link: "/category/laptop",
      },

      {
        id: 4,
        title: "Controller",
        link: "/category/controller",
      },

      {
        id: 5,
        title: "Smartphone",
        link: "/category/smartphone",
      },
    ],
  },

  help: {
    title: "Need help? Call us:",
    phoneNumber: "+11800 212 3434",
    phoneLink: "tel:+118002123434",
    icon: IoCallOutline,
  },

  actions: [
    {
      id: 1,
      title: "Sign In",
      link: "/login",
      icon: FiUser,
    },

    {
      id: 2,
      title: "Comparison",
      link: "/compare",
      icon: BiBarChart,
      count: 0,
    },

    {
      id: 3,
      title: "Favorites",
      link: "/wishlist",
      icon: FiHeart,
      count: 0,
    },

    {
      id: 4,
      title: "My Cart",
      link: "/cart",
      icon: FiShoppingCart,
      count: 0,
    },
  ],
};
