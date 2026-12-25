import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ExternalLinkIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M20 11H9Q6 11 6 15V37Q6 41 10 41H33Q37 41 37 37V26" fill="none" strokeWidth={sw(4)}/>
<path d="M19 29L40 8M27 8H40V21" fill="none" stroke="#2A9D8F" strokeWidth={sw(5)}/>

    </svg>
  );
});

ExternalLinkIcon.displayName = 'ExternalLinkIcon';

export default ExternalLinkIcon;
