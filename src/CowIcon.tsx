import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CowIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M16 14Q10 14 11 7M32 14Q38 14 37 7" fill="none" strokeWidth={sw(4)}/>
<path d="M12 21Q6 20 6 14Q11 12 15 14Q24 6 33 14Q37 12 42 14Q42 20 36 21V29Q36 39 24 39Q12 39 12 29Z" fill="#FAEDCD"/>
<path d="M13 20Q13 14 22 13Q24 24 14 27Z" fill="#264653" stroke="none"/>
<circle cx="17" cy="21" r="2.2" fill="#FFFFFF" stroke="none"/>
<circle cx="31" cy="21" r="2.2" fill="#2A2A2A" stroke="none"/>
<ellipse cx="24" cy="33" rx="13" ry="8" fill="#F4A6A4"/>
<circle cx="19" cy="33" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="29" cy="33" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

CowIcon.displayName = 'CowIcon';

export default CowIcon;
