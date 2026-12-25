import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StaplerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 19H16V33H41V39H7Z" fill="#264653"/>
<path d="M12 20L36 14L37 21L13 27Z" fill="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M6 22Q6 15 13 13L34 8Q40 7 41 15L9 24Z" fill="#E76F51"/>
<circle cx="12" cy="19" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M31 32H38" fill="none" stroke="#E76F51" strokeWidth={sw(3)}/>

    </svg>
  );
});

StaplerIcon.displayName = 'StaplerIcon';

export default StaplerIcon;
