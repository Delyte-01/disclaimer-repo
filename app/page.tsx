import ImageSection from "@/components/image-section";


export default function Home() {
  return (
    <div className="min-h-screen bg-[#f3f3f3] text-black p-4 md:p-12 lg:p-24 lg:py-18 ">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center mb-6">
        <h1 className="text-3xl md:text-5xl font-semibold text-[#ff0000]">
          DISCLAIMER
        </h1>
        <h1 className="text-lg md:text-xl mt-4">
          Please read this information carefully...
        </h1>
      </div>
      <ImageSection imgUrl="https://res.cloudinary.com/dk5mfu099/image/upload/v1767473071/643_Equipment_Supply_Depot_pstr_efanga_update-1_ef5jzy.jpg" />
      <ImageSection imgUrl="https://res.cloudinary.com/dk5mfu099/image/upload/v1767473074/643_Equipment_Supply_Depot_pstr_efanga_update-2_sjsnrc.jpg" />
      <div className="flex justify-center mt-10 font-semibold text-gray-800">
        © {new Date().getFullYear()} Designed by DelyteTech{" "}
      </div>
    </div>
  );
}
