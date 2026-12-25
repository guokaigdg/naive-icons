import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SegwayIcon = defineComponent({
  name: 'SegwayIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '31', cy: '32', r: '8', fill: '#264653' }));
      children.push(h('path', { d: 'M15 9L28 30L18 33', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M10 11L21 6', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M14 31L28 27L33 32L18 37Z', fill: '#264653' }));
      children.push(h('circle', { cx: '16', cy: '34', r: '8', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '16', cy: '34', r: '3', fill: '#264653', stroke: 'none' }));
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

export default SegwayIcon;
