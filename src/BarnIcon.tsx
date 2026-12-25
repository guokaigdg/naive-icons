import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BarnIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 24L17 10L41 16V35L20 41L6 37Z" fill="#E76F51"/>
<path d="M17 10L32 7L42 20L21 25Z" fill="#264653"/>
<path d="M21 24V40" fill="none" strokeWidth={sw(3)}/>
<path d="M9 26L16 28V38L9 36Z" fill="#FAEDCD" stroke="none"/>
<path d="M25 28L30 27V33L25 34ZM34 26L38 25V31L34 32Z" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

BarnIcon.displayName = 'BarnIcon';

export default BarnIcon;
