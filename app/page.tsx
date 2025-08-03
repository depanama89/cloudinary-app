// import { ArrowUpFromLine } from "lucide-react";
"use client";
import Image from "next/image";
import { CldImage, CldUploadButton } from "next-cloudinary";
import { useState } from "react";
import { ArrowUpFromLine } from "lucide-react";

export default function Home() {
  const [publicId, setPublicId] = useState("cld-sample-3");
  return (
    <main className="flex min-h-screen flex-col ">
      {/* <div className="h-[100dvh] w-[100dvw] bg-gray-200 flex items-center justify-center"> */}
        {/* <form
          action=""
          className="flex flex-col items-center gap-7 py-6 max-w-2xl bg-white rounded-3xl shadow-2xl w-full mx-9"
        >
          <h1 className="text-xl text-gray-400 font-semibold">Upload a file</h1>
          <div   className="bg-gray-100 px-5 py-3 flex items-center gap-2 rounded-xl border border-gray-100 hover:shadow cursor-pointer">
            <ArrowUpFromLine size={17} />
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
          </div>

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
        </form> */}
      {/* </div> */}
    </main>
  );
}
