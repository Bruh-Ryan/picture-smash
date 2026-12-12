import Image from "next/image";

type CommentSectionImages = {
  image_url: string | null;
  alt: string;
};

export default function CommentImage({
  image_url,
  alt,
}: {
  image_url: string | null;
  alt: string;
}) {
  if (!image_url) return null;

  return (
    <div className="w-full p-4 flex justify-center">
      <div className="relative aspect-square w- 4 rounded-[20%] border border-white/15 bg-yellow-900 overflow-hidden mx-auto">
        <img
          src={image_url}
          alt={alt}
          className="w-full h-full object-cover text-xs text-zinc-400 p-4"
        />
      </div>
    </div>
  );
}

