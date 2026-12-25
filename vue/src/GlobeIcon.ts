import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GlobeIcon = defineComponent({
  name: 'GlobeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 35V41M15 41H33', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M33 6C52 19 27 49 9 29', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '22', cy: '18', r: '13', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M11 17Q13 7 22 7L20 11L24 15L18 18L17 22L13 21ZM22 21Q26 15 33 16Q34 24 26 29L25 25Q21 25 22 21Z', fill: '#FAEDCD', stroke: 'none' }));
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

export default GlobeIcon;
