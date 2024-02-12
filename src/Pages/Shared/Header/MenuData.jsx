const menuData = [
  {
    id: 1,
    title: "Home",
    path: "/",
    newTab: false,
  },
  {
    id: 4,
    title: "Services",
    newTab: false,
    submenu: [
      {
        id: 41,
        title: "Ideation & Strategy",
        path: "/service-details/ideation",
        newTab: false,
      },
      {
        id: 42,
        title: "UI/UX Design",
        path: "/service-details/ux-ui",
        newTab: false,
      },
      {
        id: 43,
        title: "Web Development",
        path: "/service-details/web-development",
        newTab: false,
      },
      {
        id: 44,
        title: "App Development",
        path: "/service-details/app-development",
        newTab: false,
      },
      {
        id: 45,
        title: "Product Development",
        path: "/service-details/product-development",
        newTab: false,
      },
      {
        id: 46,
        title: "Growth & Scaling",
        path: "/service-details/growth-scaling",
        newTab: false,
      },
    ],
  },
  {
    id: 2,
    title: "About",
    path: "/about",
    newTab: false,
  },
  {
    id: 33,
    title: "Portfolio",
    path: "/portfolio",
    newTab: false,
  },
  {
    id: 3,
    title: "Contact",
    path: "/contact",
    newTab: false,
  },
];
export default menuData;
