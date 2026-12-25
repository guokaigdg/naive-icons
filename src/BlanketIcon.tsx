import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BlanketIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="9" width="33" height="30" rx="5" fill="#F4A6A4"/>
<path d="M7 26H39V37Q39 39 36 39H12Q7 39 7 35Z" fill="#E76F51"/>
<path d="M8 16H39" fill="none" strokeWidth={sw(3)}/>
<path d="M14 29V34M21 29V34M28 29V34M35 29V34" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

BlanketIcon.displayName = 'BlanketIcon';

export default BlanketIcon;
