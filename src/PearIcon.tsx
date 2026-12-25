import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PearIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 11C15 11 19 20 13 24C1 39 31 48 37 34C40 23 30 21 31 15Q30 11 24 11Z" fill="#E9C46A"/>
<path d="M24 12L21 6" fill="none" strokeWidth={sw(3)}/>
<path d="M24 11Q30 3 37 8Q32 14 24 11Z" fill="#588157" stroke="none"/>
<path d="M17 28L16 31" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

PearIcon.displayName = 'PearIcon';

export default PearIcon;
