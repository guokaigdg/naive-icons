import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const MilestoneIcon = defineComponent({
  name: 'MilestoneIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 28V5', fill: 'none' }));
      children.push(h('path', { d: 'M24 7Q29 4 34 7Q38 9 41 7V17Q36 18 33 16Q30 14 24 16Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M6 40L20 25Q24 20 28 25L42 40Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M16 32L22 25Q24 23 26 25L32 32L26 30L22 33L20 30Z', fill: '#FAEDCD', stroke: 'none' }));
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

export default MilestoneIcon;
