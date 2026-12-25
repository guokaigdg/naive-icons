import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MailCheckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="13" width="32" height="26" rx="5" fill="#E9C46A"/>
<path d="M9 16L23 27L38 16" fill="none" strokeWidth={sw(3)}/>
<circle cx="34" cy="15" r="8" fill="#2A9D8F" strokeWidth={sw(2.5)}/>
<path d="M29 15L33 18L39 12" fill="none" stroke="#FFFFFF" strokeWidth={sw(3)}/>

    </svg>
  );
});

MailCheckIcon.displayName = 'MailCheckIcon';

export default MailCheckIcon;
