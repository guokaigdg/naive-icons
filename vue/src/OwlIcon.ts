import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const OwlIcon = defineComponent({
  name: 'OwlIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 10L24 15L39 10L38 29Q37 39 24 39Q10 39 10 29Z', fill: '#264653' }));
      children.push(h('circle', { cx: '17', cy: '23', r: '7', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '23', r: '7', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '17', cy: '23', r: '3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '23', r: '3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M24 34L20 29H28Z', fill: '#E76F51', stroke: 'none' }));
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

export default OwlIcon;
