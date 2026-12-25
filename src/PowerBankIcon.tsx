import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PowerBankIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-15 24 24)">
<rect x="13" y="7" width="22" height="35" rx="5" fill="#264653"/>
<path d="M26 15L18 25H23L21 32L31 21H25Z" fill="#E9C46A" stroke="none"/>
<circle cx="19" cy="37" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="37" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="29" cy="37" r="2" fill="#FAEDCD" stroke="none"/>
</g>

    </svg>
  );
});

PowerBankIcon.displayName = 'PowerBankIcon';

export default PowerBankIcon;
