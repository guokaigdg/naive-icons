import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BrainIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 11Q17 3 12 12Q6 13 9 21Q2 29 11 33Q13 45 24 38Q35 45 37 33Q46 27 39 20Q42 13 35 12Q30 3 24 11Z" fill="#F4A6A4"/>
<path d="M24 11V38M10 19Q17 17 17 23M38 29Q31 29 31 23M16 29L13 34M31 16L35 12" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

BrainIcon.displayName = 'BrainIcon';

export default BrainIcon;
