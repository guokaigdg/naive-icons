import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SatelliteDishIcon = defineComponent({
  name: 'SatelliteDishIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 14 C11 8 19 9 27 15 C35 21 39 30 35 35 C30 40 20 35 14 29 C9 24 6 18 8 14 Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M13 14 C19 15 29 24 33 32', stroke: '#FAEDCD', 'stroke-width': sw(2.6), fill: 'none' }));
      children.push(h('path', { d: 'M22 27 L33 12', stroke: '#264653', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('rect', { x: '30', y: '7', width: '7', height: '8', rx: '3.5', fill: '#E76F51' }));
      children.push(h('path', { d: 'M20 36 L18 41 M12 42 H32', stroke: '#264653', 'stroke-width': sw(3), fill: 'none' }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default SatelliteDishIcon;
