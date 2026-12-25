import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AvocadoIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(16 24 24)">
<path d="M24 6C32 6 32 13 36 20C44 32 36 42 24 42C12 42 4 32 12 20C16 13 16 6 24 6Z" fill="#588157"/>
<path d="M24 10C29 10 29 17 33 23C39 33 31 38 24 38C17 38 9 33 15 23C19 17 19 10 24 10Z" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="28" r="7" fill="#8B5E3C" stroke="none"/>
<path d="M21 26L23 24" fill="none" stroke="#E9C46A" strokeWidth={sw(2.6)}/>
</g>

    </svg>
  );
});

AvocadoIcon.displayName = 'AvocadoIcon';

export default AvocadoIcon;
