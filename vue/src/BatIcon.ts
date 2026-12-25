import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const BatIcon = defineComponent({
  name: 'BatIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '24', cy: '20', r: '14', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M5 26Q6 17 14 14Q15 21 20 21L19 15L24 19L29 15L28 21Q33 21 34 14Q42 17 43 26Q35 24 35 31Q28 28 24 38Q20 28 13 31Q13 24 5 26Z', fill: '#264653' }));
      children.push(h('circle', { cx: '21', cy: '24', r: '1.8', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '27', cy: '24', r: '1.8', fill: '#FAEDCD', stroke: 'none' }));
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

export default BatIcon;
