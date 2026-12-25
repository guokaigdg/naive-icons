import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ImageOffIcon = defineComponent({
  name: 'ImageOffIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '9', width: '36', height: '30', rx: '5', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M7 33L17 20L26 30L32 25L41 36L38 39H10Z', fill: '#588157' }));
      children.push(h('circle', { cx: '31', cy: '18', r: '4', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M8 39L40 9', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(6) }));
      children.push(h('path', { d: 'M8 39L40 9', fill: 'none', 'stroke-width': sw(3.5) }));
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

export default ImageOffIcon;
