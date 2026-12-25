import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShipIcon = defineComponent({
  name: 'ShipIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '18', y: '6', width: '10', height: '11', rx: '1', fill: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M10 28V14H33L38 28Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M6 26L42 23L36 37Q23 41 11 37Z', fill: '#264653' }));
      children.push(h('rect', { x: '14', y: '18', width: '5', height: '4', rx: '1', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('rect', { x: '22', y: '18', width: '5', height: '4', rx: '1', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '33', cy: '30', r: '2.4', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M7 41Q13 38 18 41Q24 44 30 41Q36 38 41 41', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default ShipIcon;
