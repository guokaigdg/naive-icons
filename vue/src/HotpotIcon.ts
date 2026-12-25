import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HotpotIcon = defineComponent({
  name: 'HotpotIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 20H5V28H10M38 20H43V28H38', fill: 'none', 'stroke-width': sw(3.5) }));
      children.push(h('path', { d: 'M9 21C9 7 39 7 39 21V29C38 42 10 42 9 29Z', fill: '#E76F51' }));
      children.push(h('ellipse', { cx: '24', cy: '21', rx: '15', ry: '10', fill: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M24 12C37 19 10 23 24 30C43 30 42 13 24 12Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M24 11C38 19 10 23 24 31', fill: 'none', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '32', cy: '21', r: '2.6', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '16', cy: '21', r: '2.8', fill: '#588157', stroke: 'none' }));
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

export default HotpotIcon;
