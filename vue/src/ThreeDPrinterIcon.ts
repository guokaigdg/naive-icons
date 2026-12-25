import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ThreeDPrinterIcon = defineComponent({
  name: 'ThreeDPrinterIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 36V9H39V36M9 14H39', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M18 12H30V19L24 24L18 19Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M15 36V31H20V27H28V31H33V36Z', fill: '#E9C46A' }));
      children.push(h('rect', { x: '6', y: '35', width: '36', height: '7', rx: '2', fill: '#264653' }));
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

export default ThreeDPrinterIcon;
