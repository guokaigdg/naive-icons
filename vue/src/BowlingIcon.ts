import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BowlingIcon = defineComponent({
  name: 'BowlingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M31 6Q23 6 27 16C31 24 19 30 25 40H38C44 30 32 24 35 16Q39 6 31 6Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M28 17H35', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '17', cy: '30', r: '11', fill: '#264653' }));
      children.push(h('circle', { cx: '12', cy: '27', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '18', cy: '25', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '14', cy: '32', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default BowlingIcon;
