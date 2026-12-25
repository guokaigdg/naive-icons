import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LobsterIcon = defineComponent({
  name: 'LobsterIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M20 23Q12 26 11 17M28 23Q37 25 37 16M22 18L20 7M26 18L28 7', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M11 6L13 13L18 9C23 21 1 26 7 11L11 6Z', fill: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M36 6Q46 11 40 18C34 23 28 18 30 8L35 13Z', fill: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M24 32Q35 34 34 42Q28 43 24 40Q20 43 14 42Q13 34 24 32Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M17 23C17 13 31 13 31 23Q31 34 24 37Q17 34 17 23Z', fill: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '21', cy: '22', r: '1.8', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '27', cy: '22', r: '1.8', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M18 28Q24 31 30 28', fill: 'none', 'stroke-width': sw(2.5) }));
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

export default LobsterIcon;
