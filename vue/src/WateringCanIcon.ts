import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WateringCanIcon = defineComponent({
  name: 'WateringCanIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 21 C10 19 12 18 14 18 H30 C33 18 35 20 35 23 V35 C35 38 33 40 30 40 H14 C11 40 10 38 10 35 Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M13 18 C12 10 32 10 31 18', stroke: '#264653', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('path', { d: 'M33 31 C37 30 39 26 40 22 L43 21 C42 28 39 34 34 36 Z', fill: '#2A9D8F' }));
      children.push(h('ellipse', { cx: '41', cy: '20', rx: '3.5', ry: '2.5', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '40', cy: '20', r: '1', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '42', cy: '20', r: '1', fill: '#FAEDCD', stroke: 'none' }));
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

export default WateringCanIcon;
