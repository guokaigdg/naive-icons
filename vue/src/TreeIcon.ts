import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const TreeIcon = defineComponent({
  name: 'TreeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M17 34C2 35 4 21 11 19C7 9 22 4 27 9Q39 8 37 20C48 25 38 37 30 34Z', fill: '#588157' }));
      children.push(h('path', { d: 'M19 41Q23 31 14 23L23 28L25 18L27 28L34 23Q27 33 29 41Z', fill: '#8B5E3C' }));
      children.push(h('ellipse', { cx: '17', cy: '15', rx: '3', ry: '2', fill: '#FAEDCD', stroke: 'none', transform: 'rotate(-23 17 15)' }));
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

export default TreeIcon;
