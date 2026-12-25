import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const MushroomIcon = defineComponent({
  name: 'MushroomIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M19 23L15 39Q24 43 33 39L29 23Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M7 26C9 1 39 1 41 26Q24 31 7 26Z', fill: '#E76F51' }));
      children.push(h('circle', { cx: '17', cy: '19', r: '3', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '30', cy: '20', r: '3', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '14', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default MushroomIcon;
