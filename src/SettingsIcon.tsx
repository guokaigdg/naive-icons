import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SettingsIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M20 6H28L29 11L33 13L38 11L42 18L38 22V26L42 30L38 37L33 35L29 37L28 42H20L19 37L15 35L10 37L6 30L10 26V22L6 18L10 11L15 13L19 11Z" fill="#2A9D8F"/>
<circle cx="24" cy="24" r="7" fill="#FAEDCD"/>

    </svg>
  );
});

SettingsIcon.displayName = 'SettingsIcon';

export default SettingsIcon;
