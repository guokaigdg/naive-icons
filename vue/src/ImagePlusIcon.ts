import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ImagePlusIcon = defineComponent({
  name: 'ImagePlusIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '9', width: '36', height: '30', rx: '5', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M7 33L17 20L26 30L32 25L41 36L38 39H10Z', fill: '#588157' }));
      children.push(h('circle', { cx: '34', cy: '13', r: '8', fill: '#E76F51' }));
      children.push(h('path', { d: 'M29 13H39M34 8V18', fill: 'none', stroke: '#FFFFFF', 'stroke-width': sw(3) }));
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

export default ImagePlusIcon;
