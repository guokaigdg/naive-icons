import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SnakeIcon = defineComponent({
  name: 'SnakeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 39Q31 41 28 34C26 30 8 36 7 25C6 15 20 16 25 17Q25 9 34 9C45 9 45 26 33 26C25 26 14 22 15 26C16 29 36 24 36 35Q36 47 7 39Z', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '12', cy: '22', r: '1.8', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '19', cy: '20', r: '1.8', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '33', r: '1.8', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '30.5', cy: '16', r: '1.9', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '37.5', cy: '16', r: '1.9', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M34 11V7L30 4.5M34 7L38 4.5', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(2.7) }));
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

export default SnakeIcon;
