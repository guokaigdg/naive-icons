import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SkateboardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(34 24 24)">
<path d="M14 12V17M34 12V17M14 32V37M34 32V37" fill="none" strokeWidth={sw(5)}/>
<path d="M15 16C15 0 33 0 33 16L30 33L33 41L24 39L15 41L18 33Z" fill="#2A9D8F"/>
<path d="M17 16L31 22L30 27L18 22Z" fill="#E9C46A" stroke="none"/>
<circle cx="21" cy="13" r="1.5" fill="#FAEDCD" stroke="none"/>
<circle cx="27" cy="13" r="1.5" fill="#FAEDCD" stroke="none"/>
<circle cx="22" cy="34" r="1.5" fill="#FAEDCD" stroke="none"/>
<circle cx="26" cy="34" r="1.5" fill="#FAEDCD" stroke="none"/>
</g>

    </svg>
  );
});

SkateboardIcon.displayName = 'SkateboardIcon';

export default SkateboardIcon;
