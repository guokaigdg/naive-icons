import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TrowelIcon = defineComponent({
  name: 'TrowelIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-43 24 24)' }, [
          h('path', { d: 'M24 15V25', fill: 'none', 'stroke-width': sw(4) }),
          h('rect', { x: '19', y: '2', width: '10', height: '13', rx: '5', fill: '#8B5E3C' }),
          h('path', { d: 'M23 7V10', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(2.5) }),
          h('path', { d: 'M14 30C10 19 38 19 34 30Q31 39 24 46Q17 39 14 29Z', fill: '#2A9D8F' }),
          h('path', { d: 'M19 30Q19 32 23 37', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }),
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

export default TrowelIcon;
