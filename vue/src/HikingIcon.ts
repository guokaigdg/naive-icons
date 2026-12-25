import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HikingIcon = defineComponent({
  name: 'HikingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M39 8L33 36', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M39 8L37 15', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M7 10Q10 14 19 10L25 23Q26 26 33 27Q42 28 41 37L6 37Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M6 34Q26 37 41 33V40H6Z', fill: '#264653', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M17 19L22 17M20 24L25 22', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '12', cy: '26', r: '2.4', fill: '#E9C46A', stroke: 'none' }));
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

export default HikingIcon;
