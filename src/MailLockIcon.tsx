import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MailLockIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="11" width="33" height="25" rx="4" fill="#E9C46A"/>
<path d="M8 14L22 25L36 14" fill="none" strokeWidth={sw(3)}/>
<path d="M29 29V25A5 5 0 0 1 39 25V30" fill="none"/>
<rect x="26" y="27" width="16" height="14" rx="4" fill="#2A9D8F" strokeWidth={sw(3)}/>
<path d="M34 33V36" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

MailLockIcon.displayName = 'MailLockIcon';

export default MailLockIcon;
