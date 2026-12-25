import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CryIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="17" fill="#E9C46A"/>
<path d="M13 21L18 21L18 30C18 35 11 34 12 30Z" fill="#2A9D8F" stroke="none"/>
<path d="M30 21H35L36 30C37 34 30 35 30 30Z" fill="#2A9D8F" stroke="none"/>
<path d="M12 21Q16 21 19 17M29 17Q32 21 36 21" fill="none" strokeWidth={sw(3.2)}/>
<path d="M19 31C19 23 29 23 29 31Q29 34 24 33Q19 34 19 31Z" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

CryIcon.displayName = 'CryIcon';

export default CryIcon;
