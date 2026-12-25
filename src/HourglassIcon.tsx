import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HourglassIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 6H38M10 42H38" fill="none" stroke="#264653" strokeWidth={sw(5)}/>
<path d="M12 7H36C36 17 33 19 27 24C34 29 36 33 36 41H12C12 33 14 29 21 24C15 19 12 17 12 7Z" fill="#FFFFFF"/>
<path d="M16 13Q24 11 32 13Q30 17 24 21Q18 17 16 13Z" fill="#E9C46A" stroke="none"/>
<path d="M24 21V29" fill="none" stroke="#E9C46A" strokeWidth={sw(2.5)}/>
<path d="M15 37Q24 26 33 37Z" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

HourglassIcon.displayName = 'HourglassIcon';

export default HourglassIcon;
