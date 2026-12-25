import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const PlayingCardsIcon = defineComponent({
  name: 'PlayingCardsIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '10', width: '23', height: '26', rx: '4', fill: '#2A9D8F', transform: 'rotate(-12 24 24)' }));
      children.push(h('rect', { x: '16', y: '12', width: '23', height: '29', rx: '4', fill: '#FAEDCD', transform: 'rotate(9 24 24)' }));
      children.push(h('path', { d: 'M28 18L34 26L28 34L22 26Z', fill: '#E76F51', stroke: 'none', transform: 'rotate(9 24 24)' }));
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

export default PlayingCardsIcon;
