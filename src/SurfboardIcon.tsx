import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SurfboardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(17 24 24)">
<path d="M24 4C38 12 36 30 31 41L24 38L17 41C12 30 10 12 24 4Z" fill="#FAEDCD"/>
<path d="M17 23L30 17" fill="none" stroke="#2A9D8F" strokeWidth={sw(5)}/>
<path d="M17 30L32 24" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>
<path d="M24 10V16M24 31V37" fill="none" stroke="#8B5E3C" strokeWidth={sw(2.6)}/>
</g>

    </svg>
  );
});

SurfboardIcon.displayName = 'SurfboardIcon';

export default SurfboardIcon;
