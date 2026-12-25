import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GasStationIcon = defineComponent({
  name: 'GasStationIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M29 22Q34 19 35 26V31Q38 37 41 31V17L36 12', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '9', y: '7', width: '21', height: '33', rx: '3', fill: '#E9C46A' }));
      children.push(h('rect', { x: '13', y: '12', width: '13', height: '9', rx: '2', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M6 40H33', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '20', cy: '29', r: '3', fill: '#2A9D8F', stroke: 'none' }));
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

export default GasStationIcon;
