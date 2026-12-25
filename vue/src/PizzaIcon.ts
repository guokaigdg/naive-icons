import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PizzaIcon = defineComponent({
  name: 'PizzaIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-15 24 24)' }, [
          h('path', { d: 'M5 33L30 9Q41 20 36 35L5 36Z', fill: '#E9C46A' }),
          h('path', { d: 'M28 12L32 7Q43 17 40 37H34Q35 22 28 12Z', fill: '#8B5E3C', 'stroke-width': sw(3) }),
          h('circle', { cx: '25', cy: '21', r: '3', fill: '#E76F51', stroke: 'none' }),
          h('circle', { cx: '18', cy: '30', r: '3', fill: '#E76F51', stroke: 'none' }),
          h('circle', { cx: '29', cy: '30', r: '3', fill: '#E76F51', stroke: 'none' }),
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

export default PizzaIcon;
