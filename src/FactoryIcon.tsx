import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FactoryIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 32L10 6H17L18 32Z" fill="#E76F51"/>
<path d="M22 30L23 11H29L30 30Z" fill="#8B5E3C"/>
<path d="M6 41V27L23 19V27L41 19V41Z" fill="#264653"/>
<path d="M11 31H15V36H11ZM19 31H23V36H19ZM28 30H36V39H28Z" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

FactoryIcon.displayName = 'FactoryIcon';

export default FactoryIcon;
