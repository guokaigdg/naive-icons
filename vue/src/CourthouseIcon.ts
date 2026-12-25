import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CourthouseIcon = defineComponent({
  name: 'CourthouseIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 40H40M10 35H38M13 18V35M24 18V35M35 18V35', fill: 'none', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M6 19L24 9L42 19Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M24 7H31', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '24', cy: '15', r: '3', fill: '#E76F51', stroke: 'none' }));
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

export default CourthouseIcon;
