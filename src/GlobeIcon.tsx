import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GlobeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 35V41M15 41H33" fill="none" stroke="#8B5E3C" strokeWidth={sw(4)}/>
<path d="M33 6C52 19 27 49 9 29" fill="none" strokeWidth={sw(3)}/>
<circle cx="22" cy="18" r="13" fill="#2A9D8F"/>
<path d="M11 17Q13 7 22 7L20 11L24 15L18 18L17 22L13 21ZM22 21Q26 15 33 16Q34 24 26 29L25 25Q21 25 22 21Z" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

GlobeIcon.displayName = 'GlobeIcon';

export default GlobeIcon;
