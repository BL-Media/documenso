import type { SVGAttributes } from 'react';

export type LogoProps = SVGAttributes<SVGSVGElement>;

/**
 * BL Media brand logo (stacked "BL" mark with gradient play button + "MEDIA" wordmark).
 *
 * The lettering uses `currentColor` so it adapts to the surrounding theme (white on
 * dark backgrounds, black/near-black on light backgrounds). The play button keeps its
 * fixed brand gradient.
 */
export const BrandingLogo = ({ ...props }: LogoProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 122 130" fill="none" {...props}>
      <path
        fill="url(#bl_media_logo_gradient)"
        d="M57.23 44.17C57.24 42.26 52.43 39.59 50.63 38.22C44.68 34.15 35.27 27.7 29.41 23.71C27.61 22.5 26.21 21.61 25.21 21.26C23.46 20.64 23.07 21.88 22.86 23.74C22.43 33.67 22.8 47.56 22.68 58.22C22.69 60.38 22.66 62.85 22.88 64.84C23.08 66.37 23.42 67.54 24.87 67.19C25.89 66.94 27.41 65.98 29.44 64.62C35.31 60.62 44.19 54.53 50.09 50.5C52 49.05 57.25 46.13 57.22 44.18V44.16L57.23 44.17Z"
      />
      <path
        fill="currentColor"
        d="M47.07 0.0700039C69.52 0.960004 79.92 27.22 61.14 42.4C53.5 46.92 70.0542 46.92 71.9 61.95C73.58 75.63 61.45 88.28 48.2 88.7C38.4 88.66 15.26 88.85 3.82 88.62C2.73 88.5 2.95 87.55 2.91 86.72C2.95 76.28 2.84 20.62 2.94 1.06C3.02 0.250004 3.48 0.170004 4.27 0.100004C14.78 3.93391e-06 36.64 0.0500039 47.07 0.0700039ZM17.75 74.93C17.75 74.93 35.12 74.82 43.24 75.14C60.6 75.83 53.15 50.21 43.35 46.92C37.5 44.9561 37.5 44.2806 43.16 41.56C57.64 34.6 60.6 13.96 40.9 13.96L17.47 14.61"
      />
      <path
        fill="currentColor"
        d="M3 120V99H5.16496L16.5221 115.38H15.3864L26.6371 99H28.802V120H26.2822V102.33H26.8855L16.5221 117.33H15.2799L4.84554 102.33H5.51987V120H3Z"
      />
      <path
        fill="currentColor"
        d="M39.2392 108.39H52.3709V110.28H39.2392V108.39ZM39.5231 118.08H54.4649V120H36.8968V99H53.9325V100.92H39.5231V118.08Z"
      />
      <path
        fill="currentColor"
        d="M60.6384 120V99H70.7533C73.4033 99 75.7221 99.45 77.7096 100.35C79.7208 101.23 81.2824 102.46 82.3944 104.04C83.5065 105.62 84.0625 107.44 84.0625 109.5C84.0625 111.56 83.5065 113.38 82.3944 114.96C81.2824 116.54 79.7208 117.78 77.7096 118.68C75.7221 119.56 73.4033 120 70.7533 120H60.6384ZM63.2647 118.08H70.6114C72.8118 118.08 74.7165 117.72 76.3254 117C77.958 116.26 79.2239 115.25 80.123 113.97C81.0221 112.67 81.4717 111.18 81.4717 109.5C81.4717 107.8 81.0221 106.31 80.123 105.03C79.2239 103.75 77.958 102.75 76.3254 102.03C74.7165 101.29 72.8118 100.92 70.6114 100.92H63.2647V118.08Z"
      />
      <path fill="currentColor" d="M89.9601 120V99H92.5865V120H89.9601Z" />
      <path
        fill="currentColor"
        d="M96.6948 120L108.052 99H110.643L122 120H119.232L108.797 100.29H109.862L99.4277 120H96.6948ZM101.167 114.39L101.948 112.59H116.392L117.173 114.39H101.167Z"
      />
      <path fill="currentColor" d="M97.15 88.76H81.3V0H97.15V88.76ZM97.15 88.76H121.72V73.7H97.15V88.76Z" />
      <defs>
        <linearGradient
          id="bl_media_logo_gradient"
          x1="51.17"
          y1="55.55"
          x2="12.15"
          y2="38.92"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#492E84" />
          <stop offset="0.07" stopColor="#6A2F84" />
          <stop offset="0.19" stopColor="#A23184" />
          <stop offset="0.29" stopColor="#CB3384" />
          <stop offset="0.37" stopColor="#E43484" />
          <stop offset="0.42" stopColor="#EE3585" />
          <stop offset="0.52" stopColor="#EF4677" />
          <stop offset="0.71" stopColor="#F16062" />
          <stop offset="0.87" stopColor="#F27056" />
          <stop offset="1" stopColor="#F37652" />
        </linearGradient>
      </defs>
    </svg>
  );
};
