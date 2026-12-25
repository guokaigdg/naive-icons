import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CloudRainIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 24C4 24 3 12 13 13C15 3 29 3 31 13C41 9 46 24 35 24Z" fill="#FAEDCD"/>
<path d="M14 28Q22 40 14 40Q6 40 14 28ZM24 30Q32 43 24 43Q16 43 24 30ZM34 28Q42 40 34 40Q26 40 34 28Z" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

CloudRainIcon.displayName = 'CloudRainIcon';

export default CloudRainIcon;
