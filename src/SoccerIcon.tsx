import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SoccerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
  const labelled = Boolean(props.title || props['aria-label'] || props['aria-labelledby'] || props.role);
  const sw = scaledStroke(props.strokeWidth);
  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={props.title ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      {...normalizeIconProps(props)}
    >
      {props.title ? <title>{props.title}</title> : null}

<circle cx="24" cy="24" r="19" fill="#264653"/>
<path d="M 24.48 18.19 L 29.38 21.75 L 35.21 18.88 L 36.14 12.45 L 31.24 8.89 L 25.41 11.76 Z M 29.67 22.66 L 27.80 28.42 L 32.33 33.08 L 38.74 31.97 L 40.61 26.21 L 36.08 21.56 Z M 27.03 28.98 L 20.97 28.98 L 17.94 34.73 L 20.97 40.48 L 27.03 40.48 L 30.06 34.73 Z M 20.20 28.42 L 18.33 22.66 L 11.92 21.56 L 7.39 26.21 L 9.26 31.97 L 15.67 33.08 Z M 18.62 21.75 L 23.52 18.19 L 22.59 11.76 L 16.76 8.89 L 11.86 12.45 L 12.79 18.88 Z" fill="#FFFFFF" stroke="none"/>

    </svg>
  );
});

SoccerIcon.displayName = 'SoccerIcon';

export default SoccerIcon;
