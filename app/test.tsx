import { ArrowUpFromLine } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
<div className="h-[100dvh] w-[100dvw] bg-gray-200 flex items-center justify-center">
<form action="" className="flex flex-col items-center gap-7 py-6 bg-white rounded-3xl shadow-2xl w-full mx-9">
  <h1 className="text-xl text-gray-400 font-semibold">Upload a file</h1>
<input type="file" name="" id="file-input" className="hidden" />
<label htmlFor="file-input" className="bg-gray-100 rounded-xl flex items-center px-5 py-3 text-sm cursor-pointer border border-gray-100 transition-all duration-200 hover:shadow">
 <ArrowUpFromLine size={17} />
  Upload
</label>
</form>
</div>
  );
}
