interface Props {
  title: string;
  items: { image: string; label: string }[];
}

export default function SectionGrid({ title, items }: Props) {
  return (
    <div className="mt-6 md:mt-8 px-4 sm:px-6 lg:px-8">
      <h2 className="text-white text-base sm:text-lg md:text-xl mb-3 md:mb-4">{title}</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-6">
        {items.map((i, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-gray-200 rounded-xl flex items-center justify-center overflow-hidden hover:scale-105 transition-transform duration-200">
              <img src={i.image} alt={i.label} className="w-full h-full object-cover" />
            </div>
            <p className="text-white mt-2 text-xs sm:text-sm md:text-base text-center line-clamp-2">{i.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
