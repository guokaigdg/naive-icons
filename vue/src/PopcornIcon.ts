import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const PopcornIcon = defineComponent({
  name: 'PopcornIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 23C3 21 5 12 12 12Q14 4 23 9Q32 3 35 13C43 11 45 23 37 24Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M8 21H40L35 41H13Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M14 23H19L21 39H17Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M28 23H34L31 39H27Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '16', cy: '15', r: '3', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '29', cy: '14', r: '3', fill: '#E9C46A', stroke: 'none' }));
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

export default PopcornIcon;
