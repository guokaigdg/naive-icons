import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MarkerIcon = defineComponent({
  name: 'MarkerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(28 24 24)' }, [
          h('path', { d: 'M16 16L20 10H28L32 16V41H16Z', fill: '#264653' }),
          h('rect', { x: '14', y: '12', width: '19', height: '13', rx: '3', fill: '#E9C46A' }),
          h('path', { d: 'M20 11L24 5L28 11Z', fill: '#E76F51', stroke: 'none' }),
          h('path', { d: 'M22 29V36', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }),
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

export default MarkerIcon;
