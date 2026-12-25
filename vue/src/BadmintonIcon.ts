import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BadmintonIcon = defineComponent({
  name: 'BadmintonIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(38 23 24)' }, [
          h('path', { d: 'M17 32L8 15Q7 12 12 10L18 9Q23 3 30 9Q41 10 40 15L31 32Z', fill: '#FAEDCD' }),
          h('path', { d: 'M18 10L22 29M30 10L26 29', fill: 'none', 'stroke-width': sw(2.5) }),
          h('path', { d: 'M15 23Q24 21 33 23', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3.5) }),
          h('path', { d: 'M16 30Q24 28 32 30C35 46 13 46 16 30Z', fill: '#E76F51' }),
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

export default BadmintonIcon;
