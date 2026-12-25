import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TableTennisIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="19" y="26" width="11" height="16" rx="3" fill="#8B5E3C" transform="rotate(38 24 24)"/>
<circle cx="28" cy="22" r="14" fill="#E76F51"/>
<path d="M15 28L28 35" fill="none" strokeWidth={sw(3)}/>
<circle cx="11" cy="11" r="5" fill="#FAEDCD"/>

    </svg>
  );
});

TableTennisIcon.displayName = 'TableTennisIcon';

export default TableTennisIcon;
