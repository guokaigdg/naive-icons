import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RopeIcon = defineComponent({
  name: 'RopeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M17 39C17 28 33 27 33 16C33 3 10 5 10 18C10 31 36 21 39 34', fill: 'none', 'stroke-width': sw(8) }));
      children.push(h('path', { d: 'M17 39C17 28 33 27 33 16C33 3 10 5 10 18C10 31 36 21 39 34', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(3.5) }));
      children.push(h('rect', { x: '16', y: '21', width: '13', height: '10', rx: '4', fill: '#8B5E3C', 'stroke-width': sw(2.5), transform: 'rotate(-22 22 26)' }));
      children.push(h('path', { d: 'M21 24L23 28', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }));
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

export default RopeIcon;
