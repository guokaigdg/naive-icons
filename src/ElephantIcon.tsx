import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ElephantIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M16 30C11 32 5 26 5 17L10 16Q11 23 14 22C13 11 21 6 30 11Q42 11 42 25L41 39H33L32 33H25L24 39H16Z" fill="#2A9D8F"/>
<path d="M27 14C34 7 40 15 37 23Q36 29 30 29Q26 28 25 22Q24 17 27 14Z" fill="#2A9D8F"/>
<path d="M29 16Q35 13 34 21Q33 26 30 25Q27 24 29 16Z" fill="#F4A6A4" stroke="none"/>
<circle cx="19.5" cy="18.5" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M11 10L14 7M6 10L5 7" fill="none" stroke="#264653" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

ElephantIcon.displayName = 'ElephantIcon';

export default ElephantIcon;
