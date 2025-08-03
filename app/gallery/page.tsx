"use client";
import { Button } from "@/components/ui/button";
import { ArrowUpFromLine } from "lucide-react";
import { CldImage, CldUploadButton } from "next-cloudinary";
import { useState } from "react";

export default function Gallery() {
  const [publicId, setPublicId] = useState("");
  return (
    <section>
      <div className="flex items-center justify-between">
        <h1>Gallery</h1>
        {/* <div className="flex items-center px-5 py-3 gap-2"> */}
        <Button className="bg-gray-100 text-gray-800 hover:bg-gray-800 hover:text-gray-200">
          <ArrowUpFromLine size={16} />
          <CldUploadButton
            onUploadAdded={(result, widgets) => {
              console.log("File added:", result);
            }}
            onSuccess={(result) => {
              if (typeof result.info !== "string") {
                setPublicId(result.info?.public_id ?? "");
              }
            }}
            uploadPreset="next_cloudinary"
            className="cursor-pointer"
          />
        </Button>
        {/* </div> */}
      </div>
      <div>
        {publicId && (
          <CldImage
            width="400"
            height="300"
            src={publicId}
            tint="70:blue:green:purple"
            sizes="100vw"
            alt="Description of my image"
          />
        )}
      </div>
    </section>
  );
}
