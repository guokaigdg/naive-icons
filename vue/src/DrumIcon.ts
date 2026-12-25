import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DrumIcon = defineComponent({
  name: 'DrumIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 16H40V34Q24 44 8 34Z', fill: '#E76F51' }));
      children.push(h('ellipse', { cx: '24', cy: '16', rx: '16', ry: '6', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M8 22L16 35L24 23L32 35L40 22', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M10 7L22 15M38 7L29 16', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3) }));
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

export default DrumIcon;
