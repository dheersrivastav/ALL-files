

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
// import { useTheme } from "next-themes";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Sun, Moon, Laptop } from "lucide-react";
import { prisma } from "@/lib/prisma";

export default async function Home() {

  // const { setTheme } = useTheme();
  const snippets = await prisma.snippet.findMany();


  return (
    <div className="max-w-[1320px] mx-auto  space-y-6  ">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Home</h1>
        {/* Theme Toggle Dropdown */}
        {/* <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <Sun className="w-4 h-4" />
              Theme
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              <Sun className="mr-2 h-4 w-4" /> Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              <Moon className="mr-2 h-4 w-4" /> Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              <Laptop className="mr-2 h-4 w-4" /> System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu> */}
      </div>

      {/* Main Content */}
      <div className="flex justify-between items-center bg-muted rounded-lg p-6 shadow-sm">
        <p className="text-lg font-medium">Snippets</p>
        <Button>
          <Link href="/snippet/new">New</Link>
        </Button>
         
      </div>

      {snippets.map((v) => (
          <div key={v.id} className="flex gap-10 justify-around rounded-md p-3 bg-gray-400">
            <h1>{v.title}</h1>
           <Link href={`/snippet/${v.id}`}>
              {" "} 
              <Button variant={'link'}>View</Button>{" "}
            </Link>
          </div>
        ))}

    </div>
  );
}
