import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScatterChartIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 9V41H41" fill="none" strokeWidth={sw(3)}/>
<circle cx="15" cy="25" r="3" fill="#2A9D8F" stroke="none"/>
<circle cx="21" cy="20" r="3" fill="#2A9D8F" stroke="none"/>
<circle cx="33" cy="16" r="3" fill="#2A9D8F" stroke="none"/>
<circle cx="18" cy="31" r="3" fill="#E76F51" stroke="none"/>
<circle cx="30" cy="27" r="3" fill="#E76F51" stroke="none"/>
<circle cx="38" cy="10" r="3" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

ScatterChartIcon.displayName = 'ScatterChartIcon';

export default ScatterChartIcon;
