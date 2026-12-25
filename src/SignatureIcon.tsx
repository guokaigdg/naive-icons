import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SignatureIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 31C34 18 22 0 16 20Q11 41 26 23Q23 35 33 28L41 22" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M9 38H38" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

SignatureIcon.displayName = 'SignatureIcon';

export default SignatureIcon;
