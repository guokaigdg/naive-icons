import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PodiumIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 25H18V16H30V30H42V41H6Z" fill="#2A9D8F"/>
<path d="M18 25V40M30 30V40" fill="none" strokeWidth={sw(3)}/>
<path d="M20 9L24 6V11" fill="none" stroke="#E9C46A" strokeWidth={sw(4)}/>
<path d="M24 23V30" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

PodiumIcon.displayName = 'PodiumIcon';

export default PodiumIcon;
