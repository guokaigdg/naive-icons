import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MusicIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<ellipse cx="14" cy="34" rx="6.5" ry="4.5" transform="rotate(-20 14 34)" fill="#E76F51"/>
<ellipse cx="30" cy="29" rx="6.5" ry="4.5" transform="rotate(-20 30 29)" fill="#2A9D8F"/>
<path d="M19 33 V10 L35 6 V28" stroke="#264653" strokeWidth={sw(3.5)} fill="none"/>
<path d="M19 10 H35" stroke="#264653" strokeWidth={sw(5)} fill="none"/>

    </svg>
  );
});

MusicIcon.displayName = 'MusicIcon';

export default MusicIcon;
