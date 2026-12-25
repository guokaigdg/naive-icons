import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FountainPenIcon = defineComponent({
  name: 'FountainPenIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'translate(0 -1)' }, [
          h('g', { transform: 'rotate(40 24 24)' }, [
          h('path', { d: 'M12 28L24 6L36 28L30 35H18Z', fill: '#E9C46A' }),
          h('path', { d: 'M24 8V25', fill: 'none', 'stroke-width': sw(3) }),
          h('circle', { cx: '24', cy: '25', r: '3', fill: '#2A2A2A', stroke: 'none' }),
          h('rect', { x: '15', y: '34', width: '18', height: '8', rx: '2', fill: '#264653' }),
        ]),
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

export default FountainPenIcon;
