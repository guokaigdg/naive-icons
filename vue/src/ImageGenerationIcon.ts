import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ImageGenerationIcon = defineComponent({
  name: 'ImageGenerationIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '8', y: '9', width: '26', height: '26', rx: '4', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '16', cy: '17', r: '3', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M10 31 L18 22 L24 28 L29 23 L33 31 Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M37 8 V18 M32 13 H42', stroke: '#E76F51', 'stroke-width': sw(2.8), fill: 'none' }));
      children.push(h('path', { d: 'M39 26 L40.5 30 L44 31.5 L40.5 33 L39 37 L37.5 33 L34 31.5 L37.5 30 Z', fill: '#E9C46A', stroke: 'none' }));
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
