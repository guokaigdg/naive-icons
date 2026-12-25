import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const LionIcon = defineComponent({
  name: 'LionIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 6Q29 4 32 10Q40 8 39 17Q46 21 40 27Q44 34 36 36Q35 43 27 40Q23 44 17 40Q9 42 10 34Q3 31 8 24Q3 16 12 14Q11 5 19 9Q21 6 24 6Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M12 22C10 14 16 12 20 16Q24 14 28 16C32 12 38 14 36 22Q39 36 24 36Q9 36 12 22Z', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '17.5', cy: '22', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '30.5', cy: '22', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M24 27C14 22 13 36 24 33C35 36 34 22 24 27Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M20 25Q24 23 28 25Q28 29 24 30Q20 29 20 25Z', fill: '#2A2A2A', stroke: 'none' }));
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

export default LionIcon;
