import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CryIcon = defineComponent({
  name: 'CryIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '24', cy: '24', r: '17', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M13 21L18 21L18 30C18 35 11 34 12 30Z', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('path', { d: 'M30 21H35L36 30C37 34 30 35 30 30Z', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('path', { d: 'M12 21Q16 21 19 17M29 17Q32 21 36 21', fill: 'none', 'stroke-width': sw(3.2) }));
      children.push(h('path', { d: 'M19 31C19 23 29 23 29 31Q29 34 24 33Q19 34 19 31Z', fill: '#2A2A2A', stroke: 'none' }));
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

export default CryIcon;
