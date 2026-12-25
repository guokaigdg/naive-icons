import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ConfigIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="9" width="34" height="30" rx="6" fill="#264653"/>
<path d="M13 20H35M13 30H35" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<circle cx="19" cy="20" r="5" fill="#E9C46A"/>
<circle cx="30" cy="30" r="5" fill="#E76F51"/>

    </svg>
  );
});

ConfigIcon.displayName = 'ConfigIcon';

export default ConfigIcon;
