import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VrHeadsetIcon = defineComponent({
  name: 'VrHeadsetIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-12 24 24)' }, [
          h('path', { d: 'M10 22C10 3 33 3 37 18', fill: 'none', 'stroke-width': sw(4) }),
          h('path', { d: 'M7 20L13 13L35 15Q41 16 42 24V30Q41 36 34 37L12 32Z', fill: '#E76F51' }),
          h('path', { d: 'M6 22Q6 17 12 17L31 21Q35 22 35 27V34Q35 40 29 39L24 37Q20 28 15 34L10 33Q6 32 6 28Z', fill: '#FAEDCD' }),
          h('rect', { x: '10', y: '23', width: '4', height: '5', rx: '2', fill: '#264653', stroke: 'none' }),
          h('rect', { x: '26', y: '26', width: '4', height: '6', rx: '2', fill: '#264653', stroke: 'none' }),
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

export default VrHeadsetIcon;
