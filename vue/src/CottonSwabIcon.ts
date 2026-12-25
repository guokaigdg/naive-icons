import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CottonSwabIcon = defineComponent({
  name: 'CottonSwabIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(36 24 24)' }, [
          h('path', { d: 'M24 16V32', fill: 'none', stroke: '#264653', 'stroke-width': sw(5) }),
          h('rect', { x: '17', y: '6', width: '14', height: '13', rx: '6', fill: '#FAEDCD' }),
          h('rect', { x: '17', y: '29', width: '14', height: '13', rx: '6', fill: '#FAEDCD' }),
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

export default CottonSwabIcon;
