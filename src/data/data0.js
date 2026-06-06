import homPod1 from "../assets/Products/HomePod/homePod1.png";
import homPod2 from "../assets/Products/HomePod/homePod2.png";
import jbl1 from "../assets/Products/JBL/jbl1.png";
import jbl2 from "../assets/Products/JBL/jbl2.png";
import speaker1 from "../assets/Products/speaker/speaker1.png";
import speaker2 from "../assets/Products/speaker/speaker2.png";
import blog1 from "../assets/blog/blogImage1.jpg"
import blog2 from "../assets/blog/blogImage2.jpg"
import blog3 from "../assets/blog/blogImage3.jpg"
export const navigationZero = [
  {
    logo: "https://garagebasics.com/cdn/shop/files/Garage-Basics-2025-Web-Logo_998x285.png?v=1761956308",
    alternativeText: "logo",
  },
  {
    label: "All Departments",
    dropdown: [
      { name: "Audio Electronic", url: "/audio-electronic" },
      { name: "Camera & Drone", url: "/camera-drone" },
      { name: "Cell Phone", url: "/cell-phones" },
      { name: "Computers", url: "/computers" },
      { name: "Daily Deals", url: "/daily-deals" },
      { name: "I Pad & Tablet", url: "/i-pad-tablet" },
      { name: "Portable Speakers", url: "/portable-speakers" },
    ],
  },
  {
    label: "Home",
    dropdown: null,
  },
  {
    label: "Demos",
    dropdown: null,
  },
  {
    label: "Elements",
    dropdown: null,
  },
  {
    label: "Shop",
    title: "Product of The Week",
    products: [
      {
        id: 1,
        category: "Audio",
        name: "Home Pod",
        price: 299,
        rating: 5,
        images: [
          homPod1,
          homPod2, 
        ],
        brand: "Apple",
      },
      {
        id: 2,
        category: "Audio",
        name: "JBL Flip 6",
        price: 299,
        rating: 5,
        images: [
          jbl1,
          jbl2,
        ],
        brand: "JBL",
      },
      {
        id: 3,
        category: "iPad & Tablet",
        name: "JBL Go 2",
        price: 299,
        rating: 5,
        images: [
          speaker1,
          speaker2,
          , 
        ],
        brand: "JBL",
      },
    ],
  },
  {
    label: "Our Story",
    dropdown: null,
  },
  {
    label: "Blog",
    blogBanner:blog3,
  blogPosts : [
  {
    id: 1,
    title: "Announcing the new Fitbits Charge 6 smart Fitness",
    shortDiscription: "Recently, I was invited by Nintendo of Canada to attend a very",
    image: blog1,
    category: "Home Appliances",
    links: [
      { name: "Refrigerators", url: "/refrigerators" },
      { name: "Washing Machine", url: "/washing-machine" },
      { name: "Smart Home", url: "/smart-home" },
      { name: "Security Device", url: "/security-device" },
      { name: "View All Items", url: "/home-appliances" }
    ]
  },
  {
    id: 2,
    title: "Your Conversion Rate on Amazon",
    shortDiscription: "Recently, I was invited by Nintendo of Canada to attend a very",
    image: blog2,
    category: "Audio Electronics",
    links: [
      { name: "Gaming Devices", url: "/gaming-devices" },
      { name: "TVs and AVs", url: "/tvs-av" },
      { name: "Wearable Technology", url: "/wearables" },
      { name: "iPads and Tablets", url: "/ipads-tablets" },
      { name: "View All Items", url: "/audio-electronics" }
    ]
  },
]
  },


  {
    label: "Contacts",
    dropdown: null,
  },
  {
    label: "English",
    dropdown: [
        { name: "Arabic", url: "/arabic" },
      { name: "This is just for a demo", url: "/demo" },
    ],
  },
  {
    label: "Currency",
    dropdown: [
        { name: "EUR", url: "/eur" },
      { name: "This is just for a demo", url: "/demo" },
    ],
  },
];

export const cartItems = [
  {
    id: 1,
    name: "Throwback Hip Bag",
    brand: "Salman",
    price: 90.00,
    quantity: 1,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg", 
  },
  {
    id: 2,
    name: "Throwback Hip Bag",
    brand: "Salman",
    price: 90.00,
    quantity: 1,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg",
  },
  {
    id: 3,
    name: "Throwback Hip Bag",
    brand: "Salman",
    price: 90.00,
    quantity: 1,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg",
  }
];

// Cart Summary
export const cartSummary = {
  subtotal: 262.00,
  shippingText: "Shipping and taxes calculated at checkout",
  totalItems: 3
};
