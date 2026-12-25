import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LoanIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 28H14L21 24H30L31 28L41 25L42 30L28 40L6 35Z" fill="#2A9D8F"/>
<circle cx="20" cy="14" r="8" fill="#E9C46A"/>
<path d="M35 19V8M30 13L35 8L40 13" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

LoanIcon.displayName = 'LoanIcon';

export default LoanIcon;
