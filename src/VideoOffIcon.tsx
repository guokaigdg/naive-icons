import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VideoOffIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="14" width="24" height="20" rx="3" fill="#264653"/>
<path d="M30 20 L40 15 L40 33 L30 28 Z" fill="#E76F51"/>
<path d="M8 40 L40 8" stroke="#E76F51" strokeWidth={sw(4.5)} fill="none"/>

    </svg>
  );
});

VideoOffIcon.displayName = 'VideoOffIcon';

export default VideoOffIcon;
