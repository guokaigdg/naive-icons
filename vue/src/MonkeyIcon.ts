import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MonkeyIcon = defineComponent({
  name: 'MonkeyIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M15 15C3 9 2 30 13 28H35C46 30 45 9 33 15Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M11 25C8 17 15 10 21 10L20 6Q26 6 28 10C36 11 40 19 37 25Q42 40 24 41Q6 40 11 25Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M15 26C11 18 18 12 24 19C30 12 37 18 33 26C41 39 7 39 15 26Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '19', cy: '23', r: '1.9', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '29', cy: '23', r: '1.9', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M20 30Q24 34 28 30', fill: 'none', 'stroke-width': sw(2.6) }));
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

export default MonkeyIcon;
