import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HourglassIcon = defineComponent({
  name: 'HourglassIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 6H38M10 42H38', fill: 'none', stroke: '#264653', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M12 7H36C36 17 33 19 27 24C34 29 36 33 36 41H12C12 33 14 29 21 24C15 19 12 17 12 7Z', fill: '#FFFFFF' }));
      children.push(h('path', { d: 'M16 13Q24 11 32 13Q30 17 24 21Q18 17 16 13Z', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M24 21V29', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M15 37Q24 26 33 37Z', fill: '#E9C46A', stroke: 'none' }));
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

export default HourglassIcon;
