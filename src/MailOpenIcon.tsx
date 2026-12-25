import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MailOpenIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 20L24 6L42 20V39H6Z" fill="#E9C46A"/>
<rect x="14" y="9" width="20" height="21" rx="3" fill="#FAEDCD"/>
<path d="M17 21H30" fill="none" strokeWidth={sw(3)}/>
<path d="M6 20L24 31L42 20V40H6Z" fill="#2A9D8F"/>

    </svg>
  );
});

MailOpenIcon.displayName = 'MailOpenIcon';

export default MailOpenIcon;
