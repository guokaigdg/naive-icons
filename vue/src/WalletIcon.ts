import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const WalletIcon = defineComponent({
  name: 'WalletIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 14L36 7V19Z', fill: '#8B5E3C' }));
      children.push(h('rect', { x: '7', y: '15', width: '34', height: '23', rx: '4', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '27', y: '23', width: '15', height: '10', rx: '3', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '33', cy: '28', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default WalletIcon;
