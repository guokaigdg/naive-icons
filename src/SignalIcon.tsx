import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SignalIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 18V39M7 40H19" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<circle cx="13" cy="16" r="6" fill="#E9C46A"/>
<path d="M24 15Q29 20 24 25M29 10Q39 20 29 30M35 6Q49 20 35 34" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>

    </svg>
  );
});

SignalIcon.displayName = 'SignalIcon';

export default SignalIcon;
