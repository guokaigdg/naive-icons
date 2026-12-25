import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LineChartIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 8V40H42" fill="none" strokeWidth={sw(4)}/>
<path d="M12 29L20 17L29 24L40 11" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<circle cx="12" cy="29" r="4" fill="#E76F51" stroke="none"/>
<circle cx="20" cy="17" r="4" fill="#E76F51" stroke="none"/>
<circle cx="29" cy="24" r="4" fill="#E76F51" stroke="none"/>
<circle cx="40" cy="11" r="4" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

LineChartIcon.displayName = 'LineChartIcon';

export default LineChartIcon;
