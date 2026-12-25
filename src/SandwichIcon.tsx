import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SandwichIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8.5 25L39.7 20L42 30Q42 33 39 34L13 39Q9 40 8.5 36Z" fill="#E9C46A"/>
<path d="M10 26L38.3 20L39.8 28.5L10.25 34Z" fill="#E76F51" stroke="none"/>
<path d="M7 27Q10 30.75 15 27.75T23 26.75T31 25.25T40.8 23" fill="none" stroke="#588157" strokeWidth={sw(4)}/>
<path d="M24.28 6.63A2.65 2.65 0 0 1 27.64 6.57L40.99 17.11A2.65 2.65 0 0 1 39.71 21.82L9.01 26.08A2.65 2.65 0 0 1 6.93 21.44Z" fill="#FAEDCD"/>
<path d="M19 18.5L23.5 15M27 18L29.5 16" fill="none" stroke="#8B5E3C" strokeWidth={sw(2.8)}/>

    </svg>
  );
});

SandwichIcon.displayName = 'SandwichIcon';

export default SandwichIcon;
