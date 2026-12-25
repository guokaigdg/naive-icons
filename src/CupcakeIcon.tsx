import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CupcakeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 24L14 40Q24 43 34 40L39 24Z" fill="#E9C46A"/>
<path d="M10 26Q4 21 13 17Q12 12 20 11Q25 10 24 5Q33 8 32 15Q42 17 39 24Q34 28 10 26Z" fill="#F4A6A4"/>
<path d="M14 17Q20 20 28 15" fill="none" strokeWidth={sw(2.6)}/>
<path d="M19 32L20 38M29 32L28 38" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>

    </svg>
  );
});

CupcakeIcon.displayName = 'CupcakeIcon';

export default CupcakeIcon;
