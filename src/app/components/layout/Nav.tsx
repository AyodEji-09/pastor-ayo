"use client";
import {
  DrawerClose,
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GrMenu } from "react-icons/gr";
import logo from "@/assets/images/logo/logo.png";
import { Menubar } from "@radix-ui/react-menubar";
import {
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronDown } from "lucide-react";

const Nav = () => {
  const pathname = usePathname();
  const routes = [
    { id: "1", name: "Home", path: "/home" },
    { id: "2", name: "About", path: "/about" },
    { id: "3", name: "Events", path: "/events" },
    { id: "4", name: "Shop", path: "/shop" },
    { id: "40", name: "Blog", path: "/blogs" },
    { id: "5", name: "Bookings", path: "/bookings" },
    {
      id: "6",
      name: "Ministry",
      path: "/ministry",
      subRoutes: [
        { id: "61", name: "Music", path: "/ministry/music" },
        { id: "62", name: "Marriage", path: "/ministry/marriage" },
      ],
    },
    { id: "7", name: "Support", path: "/support" },
  ];
  return (
    <header className="bg-secondary">
      <div className="container mx-auto px-4 flex justify-between items-center font-regular py-2">
        <div className="logo">
          <Link href={"/"}>
            <Image src={logo} alt="Ayodeji Anifowose - Home" className="w-40" />
          </Link>
        </div>
        <div className="flex gap-4 items-center">
          <nav
            aria-label="Main"
            className="menu md:flex items-center gap-8 hidden"
          >
            {routes.map((route) =>
              route.subRoutes ? (
                <Menubar key={route.id} className="flex">
                <MenubarMenu>
                  <MenubarTrigger className="flex items-center gap">
                    {route.name} <ChevronDown size={12} />
                  </MenubarTrigger>
                  <MenubarContent>
                    {route.subRoutes.map((subRoute) => (
                      <MenubarItem key={subRoute.id} asChild>
                        <Link href={subRoute.path}>{subRoute.name}</Link>
                      </MenubarItem>
                    ))}
                  </MenubarContent>
                </MenubarMenu>
                </Menubar>
              ) : (
                <Link
                  key={route.id}
                  href={route.path}
                  className={`${
                    pathname === route.path
                      ? "text-primary font-medium"
                      : "font-regular"
                  }`}
                >
                  {route.name}
                </Link>
              ),
            )}
          </nav>
          <div className={`action block md:hidden`}>
            <Drawer direction="left">
              <DrawerTrigger className="cursor-pointer" aria-label="Open menu">
                <GrMenu />
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle className="sr-only">Menu</DrawerTitle>
                  <div className="logo">
                    <DrawerClose asChild>
                      <Link href={"/"}>
                        <Image src={logo} alt="Ayodeji Anifowose - Home" className="-20" />
                      </Link>
                    </DrawerClose>
                  </div>
                </DrawerHeader>
                <nav aria-label="Main" className="menu flex flex-col p-4 gap-4">
                  {routes.map((route) =>
                    route.subRoutes ? (
                      <Accordion
                        key={route.id}
                        type="single"
                        collapsible
                        className="w-full"
                      >
                        <AccordionItem value={route.id} className="border-none">
                          <AccordionTrigger className="py-2 text-base font-regular hover:no-underline">
                            {route.name}
                          </AccordionTrigger>
                          <AccordionContent className="flex flex-col gap-4 pl-4">
                            {route.subRoutes.map((subRoute) => (
                              <DrawerClose asChild key={subRoute.id}>
                                <Link
                                  href={subRoute.path}
                                  className={`${
                                    pathname === subRoute.path
                                      ? "text-primary font-medium"
                                      : "font-regular"
                                  }`}
                                >
                                  {subRoute.name}
                                </Link>
                              </DrawerClose>
                            ))}
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    ) : (
                      <DrawerClose asChild key={route.id}>
                        <Link
                          href={route.path}
                          className={`${
                            pathname === route.path
                              ? "text-primary font-medium"
                              : "font-regular"
                          }`}
                        >
                          {route.name}
                        </Link>
                      </DrawerClose>
                    ),
                  )}
                </nav>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Nav;
