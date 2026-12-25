import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LanternIcon = defineComponent({
  name: 'LanternIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 5V11', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '15', y: '8', width: '18', height: '28', rx: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M18 12H30C45 13 45 31 30 32H18C3 31 3 13 18 12Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M17.5 14.5H30.5L35.5 19.5V24.5L30.5 29.5H17.5L12.5 24.5V19.5Z', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M18.8 16.6L20 17.5M17.4 19.6H21.6Q20.1 22.9 16.9 24.4M19.6 22.4V27.5M19.8 22.6L21.5 24.1M23.2 16.9H30.9M24 19.1H30.1V21.5H24ZM23.4 23.4H30.7V27.6H23.4ZM27 23.7V27.5M23.5 25.5H30.6', fill: 'none', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(1.3) }));
      children.push(h('path', { d: 'M24 35V42', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(3.5) }));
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

export default LanternIcon;
