import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GoatIcon = defineComponent({
  name: 'GoatIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M19 17Q18 8 9 5Q10 14 16 17ZM29 17Q30 8 39 5Q38 14 32 17Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M18 28Q18 39 24 43Q30 38 30 28Z', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M13 24Q10 28 5 26Q5 16 15 16Q24 10 33 16Q43 16 43 26Q38 28 35 24Q33 35 24 36Q15 35 13 24Z', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '18.5', cy: '21.5', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '29.5', cy: '21.5', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M20 27Q24 25 28 27Q24 34 20 27Z', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M9.5 22.5L11 21M38.5 22.5L37 21', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(2.3) }));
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

export default GoatIcon;
