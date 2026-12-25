import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SatelliteDishIcon = defineComponent({
  name: 'SatelliteDishIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M18 30L27 31L32 41H12Z', fill: '#264653' }));
      children.push(h('path', { d: 'M9 10C-1 28 20 43 37 33Q25 17 9 10Z', fill: '#2A9D8F' }));
      children.push(h('ellipse', { cx: '23', cy: '21.5', rx: '18.5', ry: '6.7', fill: '#FAEDCD', 'stroke-width': sw(3), transform: 'rotate(39 23 21.5)' }));
      children.push(h('path', { d: 'M23 22L34 10', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '35', cy: '10', r: '4.5', fill: '#E76F51', 'stroke-width': sw(3) }));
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

export default SatelliteDishIcon;
