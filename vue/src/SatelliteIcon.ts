import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SatelliteIcon = defineComponent({
  name: 'SatelliteIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-30 28 27)' }, [
          h('rect', { x: '6', y: '18', width: '36', height: '14', rx: '1.5', fill: '#2A9D8F', 'stroke-width': sw(2.8) }),
          h('path', { d: 'M11 20V30M37 20V30', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2) }),
          h('rect', { x: '17', y: '16', width: '14', height: '19', rx: '3', fill: '#E9C46A' }),
          h('path', { d: 'M24 16V11', fill: 'none', 'stroke-width': sw(3) }),
          h('path', { d: 'M15 9H33Q32 15 24 15Q16 15 15 9Z', fill: '#E76F51', 'stroke-width': sw(2.5) }),
          h('circle', { cx: '24', cy: '5', r: '1.8', fill: '#2A2A2A', stroke: 'none' }),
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

export default SatelliteIcon;
