import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const IronIcon = defineComponent({
  name: 'IronIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M15 15Q13 9 21 9H33L37 23', fill: 'none', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M7 35Q13 19 27 19H37L41 35Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M7 37H41', fill: 'none', stroke: '#264653', 'stroke-width': sw(5) }));
      children.push(h('circle', { cx: '30', cy: '26', r: '5', fill: '#FAEDCD', stroke: 'none' }));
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

export default IronIcon;
