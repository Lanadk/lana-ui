"use client"

import React from 'react';
import { cn } from "@/_core/utils/cn";
import { useLanaImage } from "@/_core/i18n/lana-ui-provider";
import { getInitials } from '@/_core/utils/format';

export type AvatarImageProps = {
    src: string;
    alt: string;
    width: number;
    height: number;
    className: string;
    onError: () => void;
};

export interface AvatarLibProps {
    className?: string;
    src?: string;
    name: string;
    size?: 'small' | 'medium' | 'large' | 'picture';
    alt?: string;
    /** Image component to use instead of `<img>`; defaults to the one given to `LanaUIProvider`. */
    imageComponent?: React.ComponentType<AvatarImageProps>;
}

const SIZE_MAP = {
    small: { width: 32, height: 32 },
    medium: { width: 48, height: 48 },
    large: { width: 64, height: 64 },
    picture: { width: 160, height: 200 },
};

const DefaultImage: React.FC<AvatarImageProps> = (props) => (
    <img {...props} loading="lazy" decoding="async" />
);

export const AvatarLib: React.FC<AvatarLibProps> = ({ className,
                                                        src,
                                                        name,
                                                        size = 'medium',
                                                        alt,
                                                        imageComponent,
                                                    }) => {
    const [imageError, setImageError] = React.useState(false);
    const initials = getInitials(name);
    const sharedImage = useLanaImage();
    const Image = imageComponent ?? sharedImage ?? DefaultImage;

    return (
        <div className={cn(`avatar-lib avatar-lib--${size}`, className)}>
            {!src || imageError ? (
                <div className="avatar-lib__initials">
                    {initials}
                </div>
            ) : (
                <Image
                    src={src}
                    alt={alt || name}
                    width={SIZE_MAP[size].width}
                    height={SIZE_MAP[size].height}
                    className="avatar-lib__image"
                    onError={() => setImageError(true)}
                />
            )}
        </div>
    );
};
