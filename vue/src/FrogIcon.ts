import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FrogIcon = defineComponent({
  name: 'FrogIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 26Q7 21 10 18C6 7 21 5 23 14H25C27 5 42 7 38 18Q42 22 41 28C40 43 6 43 7 26Z', fill: '#588157' }));
      children.push(h('path', { d: 'M10 28Q24 23 38 28C36 39 12 39 10 28Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '16', cy: '16', r: '4.7', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '16', r: '4.7', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('circle', { cx: '16', cy: '16', r: '2.5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '16', r: '2.5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M16 28Q24 34 32 28', fill: 'none', 'stroke-width': sw(2.7) }));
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

export default FrogIcon;
