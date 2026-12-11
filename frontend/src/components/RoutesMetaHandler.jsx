import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_META = {
  "/": {
    title: "Mobilix Kenya - Mkadinali rides",
    description:
      "Book local transit, private rides, car rentals, and carrier services across Kwale County with Mobilix Kenya.",
  },
  "/about": {
    title: "Mobilix Kenya - About us",
    description:
      "Learn about Mobilix, our mission to simplify local transit, private bookings, and vehicle rentals in Kwale County.",
  },
  "/services": {
    title: " Mobilix Kenya - Our services",
    description:
      "Explore Mobilix local transit, private bookings, car hire, and carrier services across Kwale County.",
  },
  "/tickets": {
    title: "Mobilix Kenya - Mkadinali tickets",
    description:
      "View, manage, and verify your Mobilix transit and booking tickets online.",
  },
  "/booking": {
    title: "Mobilix Kenya - Book mkadinali rides",
    description:
      "Reserve rides, private vehicles, and carrier services quickly with Mobilix online booking.",
  },
  "/contact": {
    title: "Mobilix Kenya - Contact us",
    description:
      "Get in touch with Mobilix Kenya for ride inquiries, fleet rentals, and customer support.",
  },
};

function RouteMetaHandler() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
    const meta = ROUTE_META[cleanPath] || ROUTE_META["/"];

    document.title = meta.title;

    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement("meta");
      descTag.name = "description";
      document.head.appendChild(descTag);
    }
    descTag.setAttribute("content", meta.description);
  }, [pathname]);

  return null;
}

export default RouteMetaHandler;
