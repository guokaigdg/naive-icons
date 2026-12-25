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

<path d="M7 28L33 13L41 32L12 38Z" fill="#E9C46A"/>
<path d="M8 26L14 31L39 30" fill="none" stroke="#588157" strokeWidth={sw(4)}/>
<path d="M7 22L32 8L41 26L12 31Z" fill="#FAEDCD"/>
<path d="M21 20L27 17" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>

    </svg>
  );
});

SandwichIcon.displayName = 'SandwichIcon';

export default SandwichIcon;
