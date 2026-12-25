import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const LevelIcon = defineComponent({
  name: 'LevelIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 14H42V34H6Z', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '10', y: '20', width: '18', height: '8', rx: '4', fill: '#E9C46A' }));
      children.push(h('rect', { x: '32', y: '18', width: '6', height: '12', rx: '3', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '19', cy: '24', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '35', cy: '24', r: '1.7', fill: '#2A2A2A', stroke: 'none' }));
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

export default LevelIcon;
