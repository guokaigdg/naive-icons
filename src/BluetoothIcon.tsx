import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BluetoothIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14.4 14.4 L32.4 32.4 L23.4 41.4 L23.4 6.6 L32.4 14.4 L14.4 32.4" stroke="#2A9D8F" strokeWidth={sw(4.5)} fill="none" strokeLinejoin="round"/>

    </svg>
  );
});

BluetoothIcon.displayName = 'BluetoothIcon';

export default BluetoothIcon;
