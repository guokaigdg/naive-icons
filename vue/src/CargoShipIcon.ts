import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CargoShipIcon = defineComponent({
  name: 'CargoShipIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 27V13H20V27Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '20', y: '18', width: '10', height: '10', rx: '1', fill: '#E76F51' }));
      children.push(h('rect', { x: '30', y: '12', width: '8', height: '16', rx: '1', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M6 27H42L35 37H13Z', fill: '#264653' }));
      children.push(h('path', { d: 'M8 41Q15 36 23 41Q30 37 40 41', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '15', cy: '19', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default CargoShipIcon;
