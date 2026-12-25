import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const ImageGenerationIcon = defineComponent({
  name: 'ImageGenerationIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '12', width: '32', height: '28', rx: '4', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M9 35L17 23L24 30L28 25L37 33V38H9Z', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '16', cy: '19', r: '4', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M33 6Q34 13 42 15Q34 17 33 25Q32 17 24 15Q32 13 33 6Z', fill: '#E9C46A' }));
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

export default ImageGenerationIcon;
