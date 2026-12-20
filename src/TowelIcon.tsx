import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TowelIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 8 L40 8" stroke="#264653" strokeWidth={sw(3)} fill="none"/>
<rect x="10" y="8" width="28" height="33" rx="3" fill="#FFFFFF"/>
<path d="M10 16 L38 16 M10 26 L38 26" stroke="#2A9D8F" strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

TowelIcon.displayName = 'TowelIcon';

export default TowelIcon;
