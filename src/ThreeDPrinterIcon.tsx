import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ThreeDPrinterIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 36V9H39V36M9 14H39" fill="none" strokeWidth={sw(4)}/>
<path d="M18 12H30V19L24 24L18 19Z" fill="#2A9D8F"/>
<path d="M15 36V31H20V27H28V31H33V36Z" fill="#E9C46A"/>
<rect x="6" y="35" width="36" height="7" rx="2" fill="#264653"/>

    </svg>
  );
});

ThreeDPrinterIcon.displayName = 'ThreeDPrinterIcon';

export default ThreeDPrinterIcon;
