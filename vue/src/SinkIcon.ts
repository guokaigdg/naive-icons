import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SinkIcon = defineComponent({
  name: 'SinkIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '22', width: '32', height: '7', rx: '3', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M10 29H38Q38 40 24 40Q10 40 10 29Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M15 20V12Q24 4 30 12V16', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M30 20V23', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default SinkIcon;
