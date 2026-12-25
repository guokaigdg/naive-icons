import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CrutchIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(24 24 24)">
<path d="M16 12Q15 25 24 31Q33 25 32 12M24 30V41" fill="none" strokeWidth={sw(3.5)}/>
<path d="M17 20H31" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M12 9Q24 12 36 9L36 14Q24 17 12 14Z" fill="#E9C46A" strokeWidth={sw(3)}/>
<path d="M22 41H26" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
</g>

    </svg>
  );
});

CrutchIcon.displayName = 'CrutchIcon';

export default CrutchIcon;
