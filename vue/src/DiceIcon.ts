import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const DiceIcon = defineComponent({
  name: 'DiceIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-8 24 24)' }, [
          h('rect', { x: '7', y: '7', width: '34', height: '34', rx: '8', fill: '#FAEDCD' }),
          h('circle', { cx: '16', cy: '16', r: '4', fill: '#E76F51', stroke: 'none' }),
          h('circle', { cx: '32', cy: '32', r: '4', fill: '#E76F51', stroke: 'none' }),
          h('circle', { cx: '16', cy: '32', r: '4', fill: '#264653', stroke: 'none' }),
          h('circle', { cx: '32', cy: '16', r: '4', fill: '#264653', stroke: 'none' }),
          h('circle', { cx: '24', cy: '24', r: '3', fill: '#2A2A2A', stroke: 'none' }),
        ]),
      );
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

export default DiceIcon;
