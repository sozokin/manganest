'use client';

import NxtImg from 'next/image';
import { motion } from 'motion/react';
import { type FC as ReactFC, useMemo, useState } from 'react';

import FallbackImg from '@/assets/images/image_fallback.png';

import { IImage } from './Image.types';

const Image: ReactFC<IImage> = ({
  src,
  alt,
  height,
  width,
  onClick,
  className,
  unoptimized,
  fallbackSrc = null,
  ...rest
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const hasClick = useMemo(() => typeof onClick === 'function', [onClick]);

  // URL sources (MangaDex covers via /api/cover, chapter pages) are already resized at
  // the source, so skip Vercel Image Optimization for them to stay within the Hobby
  // plan's transformation quota. Static imports (local assets) are still optimized.
  // Pass `unoptimized={false}` to opt back in.
  const skipOptimization = unoptimized ?? typeof imgSrc === 'string';

  return hasClick ? (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <NxtImg
        src={imgSrc}
        alt={alt}
        width={width}
        height={height}
        onClick={onClick}
        unoptimized={skipOptimization}
        className={className}
        onError={() => setImgSrc(fallbackSrc ?? FallbackImg)}
        {...rest}
      />
    </motion.div>
  ) : (
    <NxtImg
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      unoptimized={skipOptimization}
      className={className}
      onError={() => setImgSrc(fallbackSrc ?? FallbackImg)}
      {...rest}
    />
  );
};

export default Image;
