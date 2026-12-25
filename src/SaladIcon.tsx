import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SaladIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 26Q5 23 8 17Q5 11 13 10Q20 6 24 19Q30 9 39 12Q42 20 34 27Z" fill="#588157"/>
<path d="M13 15L18 21M32 18L28 23" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.7)}/>
<circle cx="24" cy="21" r="7" fill="#E76F51"/>
<path d="M5.5 24Q24 26 42.5 24C41 33 34 40 24 40C14 40 7 33 5.5 24Z" fill="#2A9D8F"/>
<path d="M13 30Q15 34 20 35" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

SaladIcon.displayName = 'SaladIcon';

export default SaladIcon;
