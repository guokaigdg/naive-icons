import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FriedEggIcon = defineComponent({
  name: 'FriedEggIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M32 16L41 7', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(6) }));
      children.push(h('circle', { cx: '20', cy: '27', r: '15', fill: '#264653' }));
      children.push(h('path', { d: 'M10 29Q7 23 14 22Q17 14 23 17Q31 16 31 24Q35 30 27 33Q24 40 17 36Q10 37 10 29Z', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('circle', { cx: '21', cy: '26', r: '6', fill: '#E9C46A', stroke: 'none' }));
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

export default FriedEggIcon;
