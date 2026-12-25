import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SpinnerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 7Q39 8 41 23" fill="none" stroke="#264653" strokeWidth={sw(5.5)}/>
<path d="M40 30Q35 41 23 41" fill="none" stroke="#2A9D8F" strokeWidth={sw(5.5)}/>
<path d="M16 39Q7 34 7 24" fill="none" stroke="#E9C46A" strokeWidth={sw(5.5)}/>
<circle cx="10" cy="15" r="3" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

SpinnerIcon.displayName = 'SpinnerIcon';

export default SpinnerIcon;
