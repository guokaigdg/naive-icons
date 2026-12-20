import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MailXIcon = defineComponent({
  name: 'MailXIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '13', width: '36', height: '24', rx: '3', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M8 15 L24 28 L40 15', stroke: props.color ?? '#2A2A2A', fill: 'none' }));
      children.push(h('circle', { cx: '37', cy: '11', r: '5.5', fill: '#E76F51' }));
      children.push(h('path', { d: 'M34.8 8.8 L39.2 13.2 M39.2 8.8 L34.8 13.2', stroke: '#FFFFFF', 'stroke-width': sw(2), fill: 'none' }));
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

export default MailXIcon;
