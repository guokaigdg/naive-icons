import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BusStopIcon = defineComponent({
  name: 'BusStopIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M36 13V40M31 40H41', fill: 'none', 'stroke-width': sw(3.5) }));
      children.push(h('circle', { cx: '36', cy: '12', r: '6', fill: '#E76F51' }));
      children.push(h('path', { d: 'M6 35V19Q6 14 11 14H23Q28 14 28 19V35Z', fill: '#E9C46A' }));
      children.push(h('rect', { x: '10', y: '18', width: '14', height: '8', rx: '2', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M10 36V39M24 36V39', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '12', cy: '31', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '22', cy: '31', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default BusStopIcon;
