import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ToiletIcon = defineComponent({
  name: 'ToiletIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '8', width: '12', height: '20', rx: '2', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M8 23H41Q40 32 30 34L32 41H13L15 32Q9 31 8 23Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '16', y: '20', width: '26', height: '6', rx: '3', fill: '#2A9D8F', 'stroke-width': sw(2.8) }));
      children.push(h('path', { d: 'M11 13H14', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.4) }));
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

export default ToiletIcon;
