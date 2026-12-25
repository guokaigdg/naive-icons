import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GraduationCapIcon = defineComponent({
  name: 'GraduationCapIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M14 20H34V34Q24 39 14 34Z', fill: '#264653' }));
      children.push(h('path', { d: 'M6 20L24 10L42 20L24 28Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M24 19L40 21V32', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '40', cy: '34', r: '3', fill: '#E76F51', stroke: 'none' }));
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

export default GraduationCapIcon;
