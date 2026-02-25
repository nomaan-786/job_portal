import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import { Button } from "@/components/ui/button";
import { LogOut, User2 } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const user = false;
  return (
    <div className="bg-white">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16">
        <div>
          <h1 className="text-2xl font-bold">
            Job<span className="text-[#F83002]">Hunt</span>
          </h1>
        </div>
        <div className="flex items-center gap-12">
          <ul className="flex font-medium items-center gap-5">
            <li className="cursor-pointer hover:text-[#6A38C2]">Home</li>
            <li className="cursor-pointer hover:text-[#6A38C2]">Jobs</li>
            <li className="cursor-pointer hover:text-[#6A38C2]">Browse</li>
          </ul>
          {!user ? (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-[#6A38C2] hover:bg-[#5b30a6]">
                  Signup
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer w-9 h-9 rounded-full overflow-hidden">
                  <AvatarImage
                    src="https://github.com/shadcn.png"
                    alt="@shadcn"
                    className="rounded-full object-cover"
                  />
                  <AvatarFallback>SH</AvatarFallback>
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4 bg-white rounded-md shadow-md">
                <div className="flex gap-3 items-center mb-4">
                  <Avatar className="w-10 h-10 rounded-full overflow-hidden">
                    <AvatarImage
                      src="https://github.com/shadcn.png"
                      alt="@shadcn"
                      className="rounded-full object-cover"
                    />
                    <AvatarFallback>SH</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-base">Patel MearnStack</h4>
                    <p className="text-sm text-muted-foreground">
                      lorem ipsum dolor sit amet.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <Button variant="link" className="justify-start px-0 gap-2">
                    <User2 className="w-4 h-4" />
                    View Profile
                  </Button>
                  <Button
                    variant="link"
                    className="justify-start px-0 gap-2 text-red-500 hover:text-red-600"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
