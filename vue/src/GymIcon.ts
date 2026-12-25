import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GymIcon = defineComponent({
  name: 'GymIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-32 24 24)' }, [
          h('rect', { x: '5', y: '19', width: '38', height: '10', rx: '4', fill: '#264653' }),
          h('rect', { x: '9', y: '12', width: '8', height: '24', rx: '4', fill: '#E9C46A' }),
          h('rect', { x: '31', y: '12', width: '8', height: '24', rx: '4', fill: '#E9C46A' }),
          h('path', { d: 'M12 17V22M35 17V22', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }),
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

export default GymIcon;
