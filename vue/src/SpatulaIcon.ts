import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SpatulaIcon = defineComponent({
  name: 'SpatulaIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(34 24 24)' }, [
          h('rect', { x: '13', y: '10', width: '22', height: '16', rx: '4', fill: '#E9C46A' }),
          h('path', { d: 'M24 27V41', fill: 'none', stroke: '#264653', 'stroke-width': sw(5) }),
          h('path', { d: 'M19 15V21M24 15V21M29 15V21', fill: 'none', 'stroke-width': sw(3) }),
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

export default SpatulaIcon;
