import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BinocularsIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 32L13 13Q15 8 22 11L26 11Q34 9 35 13L41 32Z" fill="#264653"/>
<circle cx="15" cy="31" r="9" fill="#2A9D8F"/>
<circle cx="33" cy="31" r="9" fill="#2A9D8F"/>
<circle cx="13" cy="29" r="3" fill="#FAEDCD" stroke="none"/>
<circle cx="31" cy="29" r="3" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

BinocularsIcon.displayName = 'BinocularsIcon';

export default BinocularsIcon;
