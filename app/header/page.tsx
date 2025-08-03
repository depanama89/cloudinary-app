// import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Header() {
  return (
    <div className="border-b  mx-auto">
      <div className="flex h-16 items-center px-4  ">
        PHOTO APP{" "}
        <div className="ml-auto  flex items-center space-x-4">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}
