import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TrumpetIcon = defineComponent({
  name: 'TrumpetIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-35 24 24)' }, [
          h('path', { d: 'M5 21V27M5 24H14', fill: 'none', 'stroke-width': sw(3) }),
          h('path', { d: 'M11 25V29Q11 36 20 36Q28 36 28 29V25', fill: 'none', 'stroke-width': sw(3.5) }),
          h('path', { d: 'M11 20H27Q34 20 39 12V36Q34 27 27 27H11Z', fill: '#E9C46A' }),
          h('path', { d: 'M14 14V28M20 14V28M26 14V28', fill: 'none', stroke: '#264653', 'stroke-width': sw(3) }),
          h('path', { d: 'M13 14H15M19 14H21M25 14H27', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }),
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

export default TrumpetIcon;
