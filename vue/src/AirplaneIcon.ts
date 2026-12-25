import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const AirplaneIcon = defineComponent({
  name: 'AirplaneIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-18 24 24)' }, [
          h('path', { d: 'M17 19L14 9H20L31 20Z', fill: '#2A9D8F' }),
          h('path', { d: 'M8 12H13L16 18H33Q40 18 42 26Q41 30 34 30H16Q10 30 9 25Z', fill: '#FAEDCD' }),
          h('path', { d: 'M20 27L13 38H20L31 27Z', fill: '#2A9D8F' }),
          h('circle', { cx: '18', cy: '22.4', r: '1.5', fill: '#2A2A2A', stroke: 'none' }),
          h('circle', { cx: '24', cy: '22.4', r: '1.5', fill: '#2A2A2A', stroke: 'none' }),
          h('circle', { cx: '30', cy: '22.4', r: '1.5', fill: '#2A2A2A', stroke: 'none' }),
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

export default AirplaneIcon;
