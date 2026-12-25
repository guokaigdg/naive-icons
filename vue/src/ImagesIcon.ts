import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const ImagesIcon = defineComponent({
  name: 'ImagesIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '15', width: '32', height: '26', rx: '5', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '12', y: '6', width: '30', height: '28', rx: '4', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M14 29L22 20L30 27L34 22L40 32Z', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '33', cy: '14', r: '3', fill: '#E76F51', stroke: 'none' }));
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

export default ImagesIcon;
