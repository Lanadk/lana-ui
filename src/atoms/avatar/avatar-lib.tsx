"use client"

import React from 'react';
import { cn } from "@/_core/utils/cn";
import type { AvatarImageProps } from "@/_core/i18n/avatar-image.types";
import { useLanaImage } from "@/_core/i18n/lana-ui-provider";
import { getInitials } from '@/_core/utils/format';

export interface AvatarLibProps {
    className?: string;
    src?: string;
    name: string;
    size?: 'small' | 'medium' | 'large' | 'picture';
    /** Alternative text (default: `name`); empty when the name is written next to the avatar. */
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
    // The photo is often on another site, which does not need to know the page being read.
    <img {...props} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
);

export const AvatarLib: React.FC<AvatarLibProps> = ({ className,
                                                        src,
                                                        name,
                                                        size = 'medium',
                                                        alt,
                                                        imageComponent,
                                                    }) => {
    // The image that failed, not a flag: a new `src` is tried again.
    const [failedSrc, setFailedSrc] = React.useState<string>();
    const initials = getInitials(name);
    const sharedImage = useLanaImage();
    const Image = imageComponent ?? sharedImage ?? DefaultImage;

    return (
        <span className={cn(`avatar-lib avatar-lib--${size}`, className)}>
            {!src || src === failedSrc ? (
                <span className="avatar-lib__initials" aria-hidden={alt === "" || undefined}>
                    {initials}
                </span>
            ) : (
                // eslint-disable-next-line react-hooks/static-components -- chosen among existing components, not created here
                <Image
                    src={src}
                    alt={alt ?? name}
                    width={SIZE_MAP[size].width}
                    height={SIZE_MAP[size].height}
                    className="avatar-lib__image"
                    onError={() => setFailedSrc(src)}
                />
            )}
        </span>
    );
};
