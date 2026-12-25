import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const XRayIcon = defineComponent({
  name: 'XRayIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-9 24 24)' }, [
          h('rect', { x: '9', y: '7', width: '30', height: '34', rx: '3', fill: '#264653' }),
          h('path', { d: 'M17 19C10 19 11 11 16 12C18 7 25 11 22 16L26 20L20 23ZM29 28C36 26 38 33 33 34C31 40 24 38 25 32L22 27L28 24Z', fill: '#FFFFFF', stroke: 'none' }),
          h('circle', { cx: '33', cy: '12', r: '1.8', fill: '#2A9D8F', stroke: 'none' }),
          h('circle', { cx: '15', cy: '35', r: '1.8', fill: '#2A9D8F', stroke: 'none' }),
        ]),
      );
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

export default XRayIcon;
