import Image from "next/image";
import React, { ReactNode } from "react";
import logo from "../../../public/images/linklogo.png";
import { Bell, Home, icons, MessageCircle, Network } from "lucide-react";
import Link from "next/link";
import { Input } from "../ui/input";
import { SignedOut, SignedIn, SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "../ui/button";

type NavItem = {
  src: string;
  icon: ReactNode;
  text: string;
};

const Navabar = () => {
  const items: NavItem[] = [
    {
      src: "/",
      icon: <Home />,
      text: "Home",
    },

    {
      src: "/mynetwork",
      icon: <Network />,
      text: "Network",
    },

    {
      src: "/message",
      icon: <MessageCircle />,
      text: "Message",
    },
    {
      src: "/notification",
      icon: <Bell />,
      text: "Notification",
    },
  ];

  return (
    <div className="w-full md:h-20 md:p-10 flex  items-center justify-between bg-white">
      <div className="flex  items-center justify-start">
        <Image src={logo} width={100} height={100} alt="None" />
       <form action={'/search'}>
         <Input type="text" name="query" placeholder="Search post" className="w-64 bg-blue-100" />
       </form>
      </div>

      <div className="flex  items-center justify-center md:gap-5 ">
        <div className="hidden md:flex  items-center justify-between md:justify-start gap-2 md:gap-10">
          {items.map((value, idx) => {
            return (
              <div key={idx}>
                <Link
                  href={value.src}
                  className="flex flex-col items-center justify-center gap text-[10px]"
                >
                  {value.icon}
                  <h1>{value.text}</h1>
                </Link>
              </div>
            );
          })}
        </div>

        <div className="border-2 rounded-2xl cursor-pointer px-5 py-2 bg-blue-100  ">
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
<SignedOut>
  <SignInButton  mode="modal">
    <Button variant="outline">Sign In</Button>
  </SignInButton>
</SignedOut>
        </div>
      </div>
    </div>
  );
};

export default Navabar;
