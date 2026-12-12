import Image from "next/image";

type PostImageProps = {
  imageUrl: string | null;
  alt: string;
};

export default function PostImage({
  imageUrl,
  alt,
}: {
  imageUrl: string | null;
  alt: string;
}) {
  if (!imageUrl) return null;

  return (
    <div className="w-full p-4 flex justify-center">
      <div className="relative aspect-square w- 92 rounded-[20%] border border-white/15 bg-yellow-900 overflow-hidden mx-auto">
        <img
          src={imageUrl}
          alt={alt}
          className="w-full h-full object-cover text-xs text-zinc-400 p-4"
        />
      </div>
    </div>
  );
}

