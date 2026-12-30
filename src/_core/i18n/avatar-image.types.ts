/** Props given to the image component of an avatar (`imageComponent`). */
export type AvatarImageProps = {
    src: string;
    alt: string;
    width: number;
    height: number;
    className: string;
    onError: () => void;
};
