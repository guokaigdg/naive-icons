import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SoccerIcon = defineComponent({
  name: 'SoccerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '24', cy: '24', r: '18', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M24 15L33 21L29 31H19L15 21Z', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M24 7V16M9 18L16 21M32 21L39 18M19 29L15 37M29 29L34 37', fill: 'none', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M17 9L24 6L31 9L24 12M8 16L12 19L6 26M40 16L36 19L42 26M10 34L18 34L21 41M38 34L30 34L27 41Z', fill: '#264653', stroke: 'none' }));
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

export default SoccerIcon;
