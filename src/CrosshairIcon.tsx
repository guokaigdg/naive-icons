import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CrosshairIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="13" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M24 6V14M24 34V42M6 24H14M34 24H42" fill="none" strokeWidth={sw(4)}/>
<circle cx="24" cy="24" r="4" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

CrosshairIcon.displayName = 'CrosshairIcon';

export default CrosshairIcon;
