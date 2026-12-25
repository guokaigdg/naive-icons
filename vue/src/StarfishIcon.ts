import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const StarfishIcon = defineComponent({
  name: 'StarfishIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 7L29 18L42 19L33 28L35 40L24 34L13 40L16 28L6 19L19 18Z', fill: '#E76F51' }));
      children.push(h('circle', { cx: '24', cy: '24', r: '3', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '16', r: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '16', cy: '22', r: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '22', r: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '20', cy: '32', r: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '28', cy: '32', r: '2', fill: '#E9C46A', stroke: 'none' }));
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

export default StarfishIcon;
