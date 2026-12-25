import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LionIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 6Q29 4 32 10Q40 8 39 17Q46 21 40 27Q44 34 36 36Q35 43 27 40Q23 44 17 40Q9 42 10 34Q3 31 8 24Q3 16 12 14Q11 5 19 9Q21 6 24 6Z" fill="#8B5E3C"/>
<path d="M12 22C10 14 16 12 20 16Q24 14 28 16C32 12 38 14 36 22Q39 36 24 36Q9 36 12 22Z" fill="#E9C46A" stroke="none"/>
<circle cx="17.5" cy="22" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="30.5" cy="22" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M24 27C14 22 13 36 24 33C35 36 34 22 24 27Z" fill="#FAEDCD" stroke="none"/>
<path d="M20 25Q24 23 28 25Q28 29 24 30Q20 29 20 25Z" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

LionIcon.displayName = 'LionIcon';

export default LionIcon;
