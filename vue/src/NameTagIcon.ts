import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NameTagIcon = defineComponent({
  name: 'NameTagIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '12', width: '34', height: '24', rx: '5', fill: '#E9C46A' }));
      children.push(h('rect', { x: '8', y: '14', width: '30', height: '6', rx: '1', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '15', cy: '27', r: '3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M22 27H33', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M24 7V15', fill: 'none', 'stroke-width': sw(4) }));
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

export default NameTagIcon;
