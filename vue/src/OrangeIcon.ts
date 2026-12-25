import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const OrangeIcon = defineComponent({
  name: 'OrangeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '20', cy: '24', r: '14', fill: '#E76F51' }));
      children.push(h('path', { d: 'M18 12Q20 4 34 7Q31 15 18 12Z', fill: '#588157' }));
      children.push(h('path', { d: 'M18 37L41 21Q45 42 27 42Q20 42 18 37Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M26 34L36 27Q37 36 30 37Z', fill: '#FAEDCD', stroke: 'none' }));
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

export default OrangeIcon;
