import Image from "next/image";

interface Props {
  image: string;
  label: string;
}

export default function CategoryCard({ image, label }: Props) {
  return (
    <div className="flex flex-col items-center gap-0.5 sm:gap-1 md:gap-1.5 cursor-pointer active:scale-95 sm:hover:scale-105 transition-transform duration-200">
      <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-gray-200 rounded-md sm:rounded-lg md:rounded-xl flex items-center justify-center overflow-hidden shadow-sm active:shadow-lg sm:hover:shadow-md transition-shadow">
        <Image src={image} alt={label} width={112} height={112} className="w-full h-full object-cover" />
      </div>
      <p className="text-[9px] leading-[1.2] sm:text-xs md:text-sm lg:text-base text-white text-center line-clamp-2 max-w-full">{label}</p>
    </div>
  );
}
