import { getImageProps, type ImageProps } from "next/image";

// Reserve the photo area in CSS and generate Next's responsive sources on the server.
export function Photo(
  props: Omit<ImageProps, "fill" | "placeholder"> & { sizes: string },
) {
  const { props: image } = getImageProps({ ...props, fill: true });
  return <img {...image} alt={props.alt} />;
}
