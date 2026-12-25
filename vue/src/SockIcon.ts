import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const SockIcon = defineComponent({
  name: 'SockIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-10 24 24)' }, [
          h('path', { d: 'M13 11H33V26Q33 32 27 35L16 40C6 44 2 31 10 27L15 25Z', fill: '#F4A6A4' }),
          h('path', { d: 'M9 30Q13 28 18 35L14 39Q6 41 9 30M31 24V27Q31 31 26 33Q21 24 31 24Z', fill: '#E76F51', stroke: 'none' }),
          h('rect', { x: '11', y: '6', width: '23', height: '9', rx: '3', fill: '#E9C46A' }),
        ]),
      );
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

export default SockIcon;
