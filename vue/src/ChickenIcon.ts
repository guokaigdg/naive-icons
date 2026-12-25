import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ChickenIcon = defineComponent({
  name: 'ChickenIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M14 16Q6 7 17 10Q20 2 25 9Q35 4 33 16Z', fill: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M28 28Q37 36 29 40Q22 42 21 32Z', fill: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M31 20Q40 19 43 26L32 30Z', fill: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M6 35Q11 30 11 23C11 9 34 10 34 23Q34 36 17 38L19 34Q13 37 6 35Z', fill: '#FFFFFF' }));
      children.push(h('circle', { cx: '26', cy: '22', r: '2.5', fill: '#2A2A2A', stroke: 'none' }));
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

export default ChickenIcon;
