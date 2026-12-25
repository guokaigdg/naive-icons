import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HospitalBedIcon = defineComponent({
  name: 'HospitalBedIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 40V15M41 40V26M7 34H41', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '8', y: '19', width: '13', height: '10', rx: '3', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '21', y: '20', width: '20', height: '12', rx: '4', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M30 7V15M26 11H34', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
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

export default HospitalBedIcon;
