import { srcSet, type AboutImage } from "@/components/about/media";

/** Plain img with srcset, real dimensions and alt text from the media manifest. */
export function AboutImg({
  image,
  sizes,
  priority = false,
  className,
}: {
  image: AboutImage;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={image.alt}
      className={className}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      height={image.large.height}
      loading={priority ? "eager" : "lazy"}
      sizes={sizes}
      src={`/showroom/${image.slug}-640.webp`}
      srcSet={srcSet(image)}
      width={image.large.width}
    />
  );
}
