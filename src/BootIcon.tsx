import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BootIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 11H27V21Q27 25 34 26Q42 27 42 35H7Q7 29 9 25Z" fill="#8B5E3C"/>
<rect x="8" y="6" width="21" height="8" rx="3" fill="#E9C46A"/>
<path d="M7 34H42V39Q42 41 38 41H24L20 39H18V41H7Z" fill="#264653"/>
<path d="M21 20L27 19M23 25L29 24" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

BootIcon.displayName = 'BootIcon';

export default BootIcon;
