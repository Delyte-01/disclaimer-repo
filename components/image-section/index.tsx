import Image from "next/image";


interface ImageSectionProps {
  imgUrl: string;
}
const ImageSection = ({ imgUrl }:ImageSectionProps) => {
  return (
    <div className="border border-[#f3f3f3] my-5 p-4 rounded-lg shadow-lg max-w-4xl mx-auto bg-white">
      <Image
        src={imgUrl}
        alt="Equipment Supply Depot"
        width={800}
        height={600}
        className="w-full h-auto"
      />
    </div>
  );
};

export default ImageSection;
