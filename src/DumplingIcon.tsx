import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DumplingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-24 24 24)">
<path d="M6 29Q6 18 12 18Q13 12 20 13Q24 8 29 13Q36 12 37 19Q43 22 42 29Q25 42 6 29Z" fill="#FAEDCD"/>
<path d="M8 29Q23 13 40 29M13 18L17 23M23 14L24 20M34 17L31 22" fill="none" stroke="#8B5E3C" strokeWidth={sw(2.7)}/>
</g>

    </svg>
  );
});

DumplingIcon.displayName = 'DumplingIcon';

export default DumplingIcon;
