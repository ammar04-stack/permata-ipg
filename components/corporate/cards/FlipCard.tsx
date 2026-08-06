"use client";

import Image from "next/image";

interface FlipCardProps{
    name:string;
    position:string;
    portfolio:string;
    frontImage:string;
    backImage:string;
    quote:string;
    tasks:string[];
}

export default function FlipCard({
  name,
  position,
  portfolio,
  frontImage,
  backImage,
  quote,
  tasks,
}: FlipCardProps) {
  return (

<div className="overflow-hidden rounded-3xl bg-slate-900 shadow-xl transition-all duration-500 hover:shadow-teal-500/20">

<div className="grid items-center gap-10 lg:grid-cols-[340px_1fr]">

{/* Flip Image */}

<div className="flex justify-center bg-slate-950 p-8">

<div className="group h-[430px] w-[300px] [perspective:1200px]">

<div
className="
relative
h-full
w-full
transition-transform
duration-700
[transform-style:preserve-3d]
group-hover:[transform:rotateY(180deg)]
">

{/* FRONT */}

<div
className="
absolute
inset-0
overflow-hidden
rounded-3xl
[backface-visibility:hidden]
">

<Image
src={frontImage}
alt={name}
fill
sizes="300px"
className="object-cover transition-transform duration-500 group-hover:scale-105"
/>

</div>

{/* BACK */}

<div
className="
absolute
inset-0
rounded-3xl
bg-slate-900
[transform:rotateY(180deg)]
[backface-visibility:hidden]
">

<Image
src={backImage}
alt={name}
fill
sizes="300px"
className="object-cover"
/>

<div className="absolute inset-0 bg-black/45"/>

<div className="absolute bottom-8 left-6 right-6">

<p className="italic text-white">

&quot;{quote}&quot;

</p>

</div>

</div>

</div>

</div>

</div>

{/* RIGHT */}

<div className="p-10">

<p className="text-sm uppercase tracking-[0.25em] text-teal-400">

{portfolio}

</p>

<h2 className="mt-2 text-3xl font-bold text-white">

{name}

</h2>

<p className="mt-2 text-lg text-gray-300">

{position}

</p>

<div className="my-6 h-px bg-slate-700"/>

<h3 className="mb-5 text-xl font-semibold text-white">

Portfolio Tugas

</h3>

<div className="space-y-4">

{tasks.map((task,index)=>(

<div
key={index}
className="flex gap-3"
>

<div className="mt-2 h-2 w-2 rounded-full bg-teal-400"/>

<p className="leading-7 text-gray-300">

{task}

</p>

</div>

))}

</div>

</div>

</div>

</div>

)
}