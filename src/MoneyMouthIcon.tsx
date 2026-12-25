import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MoneyMouthIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#E9C46A"/>
<path d="M20 15H15Q12 19 17 19Q22 20 19 23H14M17 13V25M34 15H29Q26 19 31 19Q36 20 33 23H28M31 13V25" fill="none" strokeWidth={sw(2)}/>
<path d="M14 27H34Q24 41 14 27Z" fill="#2A2A2A" stroke="none"/>
<rect x="19" y="30" width="10" height="11" rx="2" fill="#588157" stroke="none"/>
<path d="M21 34H27M24 32V38" fill="none" stroke="#FAEDCD" strokeWidth={sw(2)}/>

    </svg>
  );
});

MoneyMouthIcon.displayName = 'MoneyMouthIcon';

export default MoneyMouthIcon;
