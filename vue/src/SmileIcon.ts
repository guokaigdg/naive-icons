import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SmileIcon = defineComponent({
  name: 'SmileIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '24', cy: '24', r: '17', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '17.5', cy: '20', r: '2.1', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '30.5', cy: '20', r: '2.1', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('ellipse', { cx: '14', cy: '26', rx: '3.6', ry: '2.7', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('ellipse', { cx: '34', cy: '26', rx: '3.6', ry: '2.7', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('path', { d: 'M17 29Q24 37 31 29', fill: 'none', 'stroke-width': sw(3) }));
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

export default SmileIcon;
