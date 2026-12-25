import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CodeReviewIcon = defineComponent({
  name: 'CodeReviewIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '8', y: '8', width: '31', height: '26', rx: '4', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M16 15L11 19L16 23M24 15L29 19L24 23', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M36 35L41 40', fill: 'none', 'stroke-width': sw(5) }));
      children.push(h('circle', { cx: '30', cy: '29', r: '9', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M27 30L32 26', fill: 'none', stroke: '#264653', 'stroke-width': sw(3) }));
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

export default CodeReviewIcon;
