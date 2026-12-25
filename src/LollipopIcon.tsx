import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LollipopIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M22 25L28 42" fill="none" stroke="#8B5E3C" strokeWidth={sw(4)}/>
<circle cx="20" cy="18" r="12" fill="#E76F51"/>
<path d="M13 17Q13 13 18 11" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M24 31Q13 24 13 34Q16 40 24 33Q38 37 34 27Q31 24 24 31Z" fill="#2A9D8F"/>

    </svg>
  );
});

LollipopIcon.displayName = 'LollipopIcon';

export default LollipopIcon;
