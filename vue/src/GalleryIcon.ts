import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const GalleryIcon = defineComponent({
  name: 'GalleryIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '7', width: '34', height: '34', rx: '2', fill: '#8B5E3C' }));
      children.push(h('rect', { x: '11', y: '11', width: '26', height: '26', rx: '1', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '18', cy: '18', r: '4', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M11 36L22 22L27 27L32 21L37 26V37H11Z', fill: '#588157', stroke: 'none' }));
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

export default GalleryIcon;
